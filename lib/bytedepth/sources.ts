const publishers: Record<string, string> = {
  'developer.mozilla.org': 'MDN Web Docs', 'support.mozilla.org': 'Mozilla Support',
  'nasa.gov': 'NASA', 'cisco.com': 'Cisco', 'britannica.com': 'Encyclopaedia Britannica',
  'thefoa.org': 'Fiber Optic Association', 'ndsa.org': 'National Digital Stewardship Alliance',
  'nist.gov': 'NIST', 'csrc.nist.gov': 'NIST Computer Security Resource Center',
  'itl.nist.gov': 'NIST Engineering Statistics Handbook', 'rfc-editor.org': 'RFC Editor',
  'w3.org': 'World Wide Web Consortium', 'computerhistory.org': 'Computer History Museum',
  'docs.python.org': 'Python documentation', 'learn.microsoft.com': 'Microsoft Learn',
  'support.apple.com': 'Apple Support', 'support.google.com': 'Google Help',
  'support.microsoft.com': 'Microsoft Support', 'github.com': 'GitHub',
  'hackage.haskell.org': 'Hackage', 'doc.rust-lang.org': 'The Rust Programming Language',
  'kernel.org': 'Linux kernel documentation', 'loc.gov': 'Library of Congress',
  'arxiv.org': 'arXiv', 'doi.org': 'DOI', 'modernrobotics.northwestern.edu': 'Modern Robotics',
  'workspace.google.com': 'Google Workspace', 'rocksdb.org': 'RocksDB',
  'gs1.org': 'GS1',
  'brlcad.org': 'BRL-CAD',
  'docs.qgis.org': 'QGIS documentation',
  'white-rabbit.web.cern.ch': 'CERN',
  'browser.mt': 'Project Bergamot',
  'gps.gov': 'GPS.gov',
  'ieee802.org': 'IEEE 802',
  'standards.ieee.org': 'IEEE Standards Association',
  'xlinux.nist.gov': 'NIST Dictionary of Algorithms and Data Structures',
  'cisa.gov': 'CISA',
  'itu.int': 'International Telecommunication Union',
  'gnu.org': 'GNU Project',
  'scikit-learn.org': 'scikit-learn documentation',
  'apple.github.io': 'Apple Open Source',
  'docs.github.com': 'GitHub Docs',
};

export function publisherName(source: string) {
  const host = new URL(source).hostname.replace(/^www\./, '');
  if (host === 'github.com') {
    const path = new URL(source).pathname.split('/').filter(Boolean);
    if (path.length >= 2) return `GitHub · ${path[1]}`;
  }
  return publishers[host] ?? host;
}
