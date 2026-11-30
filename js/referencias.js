// Referências oficiais verificadas no NASA Technical Reports Server (NTRS) em 30/11/2026.
// Os resumos dos trechos usados no site foram traduzidos e condensados pela equipe.
const R = (id, titulo, autores, tipo) => ({ id, titulo, autores, tipo, url: `https://ntrs.nasa.gov/citations/${id}` });

export const REFERENCIAS = Object.fromEntries([
  R('20210011385', 'Burning and Suppression of Solids–II (BASS-II) Summary Report', 'Olson, S. L.; Ferkul, P. V.; Bhattacharjee, S.; Miller, F. J.', 'Memorando técnico'),
  R('20160000593', 'Combustion of Solids in Microgravity: Results from the BASS-II Experiment', 'Ferkul, P. V.; Bhattacharjee, S.; Fernandez-Pello, C.; Miller, F.', 'Apresentação'),
  R('20140011099', 'Thickness and Fuel Preheating Effects on Material Flammability in Microgravity from the BASS Experiment', 'Ferkul, P. V.; Olson, S. L.; Takahashi, F.; Endo, M.', 'Apresentação'),
  R('20150008962', 'Concurrent Flame Growth, Spread and Extinction over Composite Fabric Samples in Low Speed Purely Forced Flow in Microgravity', 'Zhao, X.; T\'ien, J. S.; Ferkul, P. V.; Olson, S. L.', 'Artigo de conferência'),
  R('20150008961', 'Microgravity Flammability of PMMA Rods in Concurrent Flow', 'Olson, S. L.; Ferkul, P. V.', 'Artigo de conferência'),
  R('20150019858', 'Results from On-Board CSA-CP and CDM Sensor Readings During the BASS-II Experiment in the Microgravity Science Glovebox', 'Olson, S. L.; Ferkul, P. V.; Bhattacharjee, S.', 'Artigo de conferência'),
  R('20170000230', 'Operation and Development Status of the Spacecraft Fire Experiments (Saffire)', 'Ruff, G. A.; Urban, D. L.', 'Artigo de conferência'),
  R('20170001636', 'The Spacecraft Fire Experiment (Saffire) – Objectives, Development and Status', 'Schoren, W.; Ruff, G. A.; Urban, D. L.', 'Artigo de conferência'),
  R('20240007488', 'Preliminary Results from the Saffire VI Experiment', 'Urban, D. L.; Ruff, G. A.; Ferkul, P.; Easton, J.', 'Apresentação'),
  R('20210012108', 'The Combustion Product Monitor instrument for the spacecraft fire safety demonstration project', 'Briggs, R. M.; Bendig, R. M.; Fradet, M.', 'Pré-impressão'),
  R('20070031686', 'Particle and Smoke Detection on ISS for Next Generation Smoke Detectors', 'Urban, D. L.; Ruff, G.; Yuan, Z.; Sheredy, W.', 'Apresentação'),
  R('20130000422', 'Particle Morphology and Size Results from the Smoke Aerosol Measurement Experiment-2', 'Urban, D. L.; Ruff, G. A.; Greenberg, P. S.; Fischer, D.', 'Artigo de conferência'),
  R('20150010172', 'Particle Morphology Results from the Smoke Aerosol Measurement Experiment-Reflight', 'Urban, D.; Ruff, G.; Greenberg, P.; Meyer, M.', 'Apresentação (sem resumo no NTRS)'),
  R('20170007283', 'Spacecraft Fire Safety Research at NASA Glenn Research Center', 'Meyer, M.', 'Artigo de conferência'),
  R('20220004425', 'Feasibility of using Low-Cost COTS Sensors for Particulate Monitoring in Space Missions', 'Meyer, M. E.; Afshar-Mohajer, N.; Cross, E. S.; Mudgett, P. D.', 'Artigo de conferência'),
  R('20150023456', 'Detailed Results from the Flame Extinguishment Experiment (FLEX) March 2009 to December 2011', 'Dietrich, D. L.; Ferkul, P. V.; Bryg, V. M.; Nayagam, M. V.', 'Publicação técnica'),
  R('20090014812', 'Multi-User Droplet Combustion Apparatus – Flame Extinguishment Experiment', 'Williams, F. A.; Nayagam, V.; Choi, M. Y.; Dryer, F. L.', 'Outro'),
  R('20130014061', 'Methanol Droplet Combustion in Oxygen-Inert Environments in Microgravity', 'Nayagam, V.; Dietrich, D. L.; Hicks, M. C.; Williams, F. A.', 'Artigo de conferência'),
  R('20160000344', 'Aspects of Cool-Flame Supported Droplet Combustion in Microgravity', 'Nayagam, V.; Dietrich, D. L.; Williams, F. A.', 'Apresentação'),
  R('20210015913', 'Advanced Combustion via Microgravity Experiments (ACME) on the International Space Station (ISS)', 'Stocker, D.', 'Pôster'),
  R('20220015583', 'ACME: Advanced Combustion via Microgravity Experiments', 'Stocker, D. P.', 'Pôster'),
  R('20140009169', 'Gaseous Non-Premixed Flame Research Planned for the International Space Station', 'Stocker, D. P.; Takahashi, F.; Hickman, J. M.; Suttles, A. C.', 'Artigo de conferência'),
  R('20160010073', 'A Burning Rate Emulator (BRE) for Study in Microgravity', 'Markan, A.; Sunderland, P. B.; Quintiere, J. G.; DeRis, J.', 'Apresentação'),
  R('20090014827', 'Smoke Point in Co-flow Experiment', 'Urban, D. L.; Sunderland, P. B.; Yuan, Z.', 'Outro'),
  R('20140017780', 'An Experimental and Computational Study on Soot Formation in a Coflow Jet Flame Under Microgravity and Normal Gravity', 'Ma, B.; Cao, S.; Giassi, D.; Stocker, D. P.', 'Artigo de conferência'),
  R('20150002322', 'A Computational and Experimental Study of Coflow Laminar Methane/Air Diffusion Flames: Effects of Fuel Dilution, Inlet Velocity, and Gravity', 'Cao, S.; Ma, B.; Bennett, B. A. V.; Giassi, D.; Stocker, D. P.', 'Artigo'),
  R('20200000361', 'Solid Fuel Ignition and Extinction (SoFIE) Project on ISS', 'Ferkul, P.; Brown, L.; Mroczka, C.; Bhattacharjee, S.; Fernandez-Pello, C.', 'Documento de projeto'),
  R('20210023584', 'What\'s New in the PSI? (Physical Sciences Informatics)', 'Stephens, K.', 'Apresentação'),
  R('19930040901', 'Downward Diffusion Flame Spread and Extinction in Variable Gravitational Fields – Lunar and Martian Simulations', 'Sacksteder, K. R.; T\'ien, J. S.', 'Artigo'),
  R('20210022403', 'Topical: Challenges and Research Needs for Micro- and Partial-Gravity Fires', 'Liao, Y.-T.; Carmignani, L.; Niehaus, J.; et al.', 'White paper'),
  R('20205000063', 'Spacecraft Fire Safety Technology Development Plan For Exploration Missions', 'Ruff, G. A.; Urban, D. L.; Dietrich, D. L.', 'Artigo de conferência'),
  R('20010074098', 'Physical and Chemical Aspects of Fire Suppression in Extraterrestrial Environments', 'Takahashi, F.; Linteris, G. T.; Katta, V. R.', 'Artigo'),
].map((r) => [r.id, r]));

export const ref = (id) => {
  const r = REFERENCIAS[id];
  if (!r) throw new Error(`Referência desconhecida: ${id}`);
  return r;
};
