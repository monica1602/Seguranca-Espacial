"""Gera dados/ensaios_simulados.csv: conjunto ILUSTRATIVO de ensaios de combustão em microgravidade.

ATENÇÃO: os valores são SIMULADOS. Não são medições da NASA. As tendências qualitativas
(chamas sensíveis a fluxos baixos, extinção por baixo fluxo entre ~1 e 5 cm/s e mais alta
com menos O2) foram inspiradas em resumos do BASS-II no NTRS (20150008962, 20140011099),
mas os números, materiais e fórmulas são inventados para demonstrar o painel.

Uso:  python analise/gerar_dados_simulados.py   (requer numpy e pandas)
"""
from pathlib import Path

import numpy as np
import pandas as pd

rng = np.random.default_rng(2026)
N = 360
MATERIAIS = {
    # nome: (taxa base mm/s, espessura mm, fator de sopro, índice de fumaça base)
    "Tecido algodão/fibra de vidro": (2.4, 0.3, 1.0, 1.0),
    "PMMA fino": (1.2, 1.0, 1.3, 1.6),
    "PMMA espesso": (0.45, 10.0, 1.8, 1.9),
    "Nomex": (0.6, 0.4, 0.8, 0.7),
}
nomes = list(MATERIAIS)

material = rng.choice(nomes, N)
config = rng.choice(["concorrente", "oposto"], N, p=[0.6, 0.4])
o2 = np.round(rng.choice([16, 18, 21, 24, 27, 30], N) + rng.normal(0, 0.4, N), 1)
pressao = rng.choice([70.3, 101.3], N, p=[0.35, 0.65])
fluxo = np.round(np.exp(rng.uniform(np.log(0.5), np.log(45), N)), 2)

base = np.array([MATERIAIS[m][0] for m in material])
esp = np.array([MATERIAIS[m][1] for m in material])
sopro_f = np.array([MATERIAIS[m][2] for m in material])
fum = np.array([MATERIAIS[m][3] for m in material])

fator_cfg = np.where(config == "concorrente", 1.0, 0.55)
taxa = base * np.clip((o2 - 14) / 7, 0.05, None) ** 1.3 * fluxo / (fluxo + 3) * (pressao / 101.3) ** 0.3 * fator_cfg
taxa *= rng.lognormal(0, 0.15, N)

v_quench = np.clip(1 + (24 - o2) * 0.6, 0.6, 6) * rng.lognormal(0, 0.1, N)
v_sopro = (10 + (o2 - 16) * 4) * sopro_f * rng.lognormal(0, 0.1, N)
resultado = np.where(fluxo < v_quench, "extinção por baixo fluxo",
                     np.where(fluxo > v_sopro, "extinção por sopro", "chama sustentada"))

ignicao = (4 + 40 / np.clip(o2 - 12, 1, None) * (1 + np.log1p(esp) / 2)) * rng.lognormal(0, 0.12, N)
fumaca = fum * (1 + 0.15 * (o2 - 21) / 9) * rng.lognormal(0, 0.2, N)

df = pd.DataFrame({
    "ensaio": [f"SIM-{i + 1:03d}" for i in range(N)],
    "dado": "SIMULADO",
    "inspirado_em": np.where(np.isin(material, ["PMMA espesso", "Nomex"]), "Saffire (escala grande)", "BASS-II (escala pequena)"),
    "material": material,
    "espessura_mm": esp,
    "configuracao": config,
    "o2_pct": o2,
    "pressao_kpa": pressao,
    "fluxo_cm_s": fluxo,
    "taxa_propagacao_mm_s": np.round(taxa, 3),
    "tempo_ignicao_s": np.round(ignicao, 1),
    "indice_fumaca": np.round(fumaca, 2),
    "resultado": resultado,
})

# Ausências e valores atípicos propositais, para demonstrar o tratamento de dados.
for col in ["taxa_propagacao_mm_s", "tempo_ignicao_s", "indice_fumaca"]:
    df.loc[rng.choice(N, 6, replace=False), col] = np.nan
df.loc[rng.choice(N, 3, replace=False), "taxa_propagacao_mm_s"] = [9.8, 11.2, 12.5]

saida = Path(__file__).resolve().parent.parent / "dados" / "ensaios_simulados.csv"
df.to_csv(saida, index=False)

print(f"{len(df)} ensaios SIMULADOS gravados em {saida.name}")
print(df.groupby("material")["taxa_propagacao_mm_s"].agg(["count", "mean", "std"]).round(3))
print("Correlação de Pearson O2 x taxa:", round(df["o2_pct"].corr(df["taxa_propagacao_mm_s"]), 3))
print(df["resultado"].value_counts())
