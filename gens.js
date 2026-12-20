// Nesil/versiyon seçenekleri: "Marka Model": [{ id, label }]. Fotoğrafın `gen` alanı bu id'lerden biridir.
const GENS = {
 "Subaru Forester": [ { "id": "SF", "label": "SF (1997–2002)" }, { "id": "SG", "label": "SG (2002–2008)" }, { "id": "SH", "label": "SH (2008–2012)" }, { "id": "SJ", "label": "SJ (2012–2018)" }, { "id": "SK", "label": "SK (2018–2024)" }, { "id": "SL", "label": "SL (2024–)" }
 ],
 "Subaru BRZ": [ { "id": "ZC6", "label": "ZC6 (2012–2020)" }, { "id": "ZD8", "label": "ZD8 (2021–)" }
 ],
 "Lexus RX": [ { "id": "XU10", "label": "XU10 (1998–2003)" }, { "id": "XU30", "label": "XU30 (2003–2009)" }, { "id": "AL10", "label": "AL10 (2009–2015)" }, { "id": "AL20", "label": "AL20 (2015–2022)" }, { "id": "AL30", "label": "AL30 (2022–)" }
 ],
 "Lexus NX": [ { "id": "AZ10", "label": "AZ10 (2014–2021)" }, { "id": "AZ20", "label": "AZ20 (2021–)" }
 ],
 "Land Rover Defender": [ { "id": "Classic", "label": "Classic (1983–2016)" }, { "id": "L663", "label": "L663 (2020–)" }
 ],
 "Land Rover Range Rover Evoque": [ { "id": "L538", "label": "L538 (2011–2018)" }, { "id": "L551", "label": "L551 (2018–)" }
 ],
 "Renault Clio": [ { "id": "I", "label": "I (1990–1998)" }, { "id": "II", "label": "II (1998–2005)" }, { "id": "III", "label": "III (2005–2012)" }, { "id": "IV", "label": "IV (2012–2019)" }, { "id": "V", "label": "V (2019–)" }
 ],
 "Renault Megane": [ { "id": "I", "label": "I (1995–2002)" }, { "id": "II", "label": "II (2002–2008)" }, { "id": "III", "label": "III (2008–2016)" }, { "id": "IV", "label": "IV (2016–2022)" }, { "id": "E-Tech", "label": "E-Tech Electric (2022–)" }
 ],
 "Renault Megane RS": [ { "id": "II", "label": "II (2004–2009)" }, { "id": "III", "label": "III (2009–2015)" }, { "id": "IV", "label": "IV (2018–2023)" }
 ],
 "Renault Captur": [ { "id": "I", "label": "I (2013–2019)" }, { "id": "II", "label": "II (2019–)" }
 ],
 "Renault Twingo": [ { "id": "I", "label": "I (1993–2007)" }, { "id": "II", "label": "II (2007–2014)" }, { "id": "III", "label": "III (2014–2024)" }
 ],
 "Dacia Sandero": [ { "id": "I", "label": "I (2007–2012)" }, { "id": "II", "label": "II (2012–2020)" }, { "id": "III", "label": "III (2020–)" }
 ],
 "Dacia Logan": [ { "id": "I", "label": "I (2004–2012)" }, { "id": "II", "label": "II (2012–2020)" }, { "id": "III", "label": "III (2020–)" }
 ],
 "Fiat Panda": [ { "id": "I", "label": "I (1980–2003)" }, { "id": "II", "label": "II (2003–2012)" }, { "id": "III", "label": "III (2011–2024)" }
 ],
 "Fiat Punto": [ { "id": "I", "label": "I (1993–1999)" }, { "id": "II", "label": "II (1999–2005)" }, { "id": "Grande Punto", "label": "Grande Punto (2005–2009)" }, { "id": "Evo", "label": "Punto Evo (2009–2012)" }
 ],
 "Peugeot 208": [ { "id": "I", "label": "I (2012–2019)" }, { "id": "II", "label": "II (2019–)" }
 ],
 "Peugeot 308": [ { "id": "T7", "label": "T7 (2007–2013)" }, { "id": "T9", "label": "T9 (2013–2021)" }, { "id": "P5", "label": "P5 (2021–)" }
 ],
 "Peugeot 508": [ { "id": "I", "label": "I (2010–2018)" }, { "id": "II", "label": "II (2018–)" }
 ],
 "Peugeot 2008": [ { "id": "I", "label": "I (2013–2019)" }, { "id": "II", "label": "II (2019–)" }
 ],
 "Citroen C3": [ { "id": "I", "label": "I (2002–2009)" }, { "id": "II", "label": "II (2009–2016)" }, { "id": "III", "label": "III (2016–2024)" }, { "id": "IV", "label": "IV (2024–)" }
 ],
 "Citroen C4": [ { "id": "I", "label": "I (2004–2010)" }, { "id": "II", "label": "II (2010–2018)" }, { "id": "III", "label": "III (2020–)" }
 ],
 "Citroen Berlingo": [ { "id": "I", "label": "I (1996–2008)" }, { "id": "II", "label": "II (2008–2018)" }, { "id": "III", "label": "III (2018–)" }
 ],
 "Opel Corsa": [ { "id": "B", "label": "B (1993–2000)" }, { "id": "C", "label": "C (2000–2006)" }, { "id": "D", "label": "D (2006–2014)" }, { "id": "E", "label": "E (2014–2019)" }, { "id": "F", "label": "F (2019–)" }
 ],
 "Opel Astra": [ { "id": "G", "label": "G (1998–2004)" }, { "id": "H", "label": "H (2004–2009)" }, { "id": "J", "label": "J (2009–2015)" }, { "id": "K", "label": "K (2015–2021)" }, { "id": "L", "label": "L (2021–)" }
 ],
 "Opel Insignia": [ { "id": "A", "label": "A (2008–2017)" }, { "id": "B", "label": "B (2017–2022)" }
 ],
 "Opel Mokka": [ { "id": "A", "label": "A (2012–2019)" }, { "id": "B", "label": "B (2020–)" }
 ],
 "Mitsubishi Lancer Evolution": [ { "id": "I", "label": "I (1992–1994)" }, { "id": "II", "label": "II (1994–1995)" }, { "id": "III", "label": "III (1995–1996)" }, { "id": "IV", "label": "IV (1996–1998)" }, { "id": "V", "label": "V (1998–1999)" }, { "id": "VI", "label": "VI (1999–2001)" }, { "id": "VII", "label": "VII (2001–2003)" }, { "id": "VIII", "label": "VIII (2003–2005)" }, { "id": "IX", "label": "IX (2005–2007)" }, { "id": "X", "label": "X (2007–2016)" }
 ],
 "Ford Mustang Shelby": [ { "id": "I", "label": "I GT350/GT500 (1965–1970)" }, { "id": "S197", "label": "S197 GT500 (2007–2014)" }, { "id": "S550", "label": "S550 GT350/GT500 (2015–2022)" }
 ],
 "Ford Focus ST": [ { "id": "Mk2", "label": "Mk2 (2005–2010)" }, { "id": "Mk3", "label": "Mk3 (2012–2018)" }, { "id": "Mk4", "label": "Mk4 (2019–2025)" }
 ],
 "Honda Jazz": [ { "id": "I", "label": "I (2001–2008)" }, { "id": "II", "label": "II (2008–2015)" }, { "id": "III", "label": "III (2013–2020)" }, { "id": "IV", "label": "IV (2020–)" }
 ],
 "Kia Ceed": [ { "id": "ED", "label": "ED (2006–2012)" }, { "id": "JD", "label": "JD (2012–2018)" }, { "id": "CD", "label": "CD (2018–)" }
 ],
 "Kia Picanto": [ { "id": "SA", "label": "SA (2004–2011)" }, { "id": "TA", "label": "TA (2011–2017)" }, { "id": "JA", "label": "JA (2017–)" }
 ],
 "Opel Zafira": [ { "id": "A", "label": "A (1999–2005)" }, { "id": "B", "label": "B (2005–2014)" }, { "id": "C", "label": "C Tourer (2011–2019)" }
 ],
 "Audi Q3": [ { "id": "8U", "label": "8U (2011–2018)" }, { "id": "F3", "label": "F3 (2018–2025)" }, { "id": "FJ", "label": "FJ (2025–)" }
 ],
 "Audi Q7": [ { "id": "4L", "label": "4L (2005–2015)" }, { "id": "4M", "label": "4M (2015–)" }
 ],
 "Audi A1": [ { "id": "8X", "label": "8X (2010–2018)" }, { "id": "GB", "label": "GB (2018–2025)" }
 ],
 "Audi A3": [ { "id": "8L", "label": "8L (1996–2003)" }, { "id": "8P", "label": "8P (2003–2012)" }, { "id": "8V", "label": "8V (2012–2020)" }, { "id": "8Y", "label": "8Y (2020–)" }
 ],
 "Audi A4": [ { "id": "B5", "label": "B5 (1994–2001)" }, { "id": "B6", "label": "B6 (2000–2004)" }, { "id": "B7", "label": "B7 (2004–2008)" }, { "id": "B8", "label": "B8 (2007–2015)" }, { "id": "B9", "label": "B9 (2015–2024)" }
 ],
 "Audi A5": [ { "id": "8T", "label": "8T (2007–2016)" }, { "id": "F5", "label": "F5 (2016–2024)" }, { "id": "B10", "label": "B10 (2024–)" }
 ],
 "Audi A6": [ { "id": "C5", "label": "C5 (1997–2004)" }, { "id": "C6", "label": "C6 (2004–2011)" }, { "id": "C7", "label": "C7 (2011–2018)" }, { "id": "C8", "label": "C8 (2018–)" }
 ],
 "Audi Q5": [ { "id": "8R", "label": "8R (2008–2017)" }, { "id": "FY", "label": "FY (2017–2024)" }, { "id": "FZ", "label": "FZ (2024–)" }
 ],
 "Audi R8": [ { "id": "Type 42", "label": "Type 42 (2006–2015)" }, { "id": "Type 4S", "label": "Type 4S (2015–2023)" }
 ],
 "Audi TT": [ { "id": "8N", "label": "8N (1998–2006)" }, { "id": "8J", "label": "8J (2006–2014)" }, { "id": "8S", "label": "8S (2014–2023)" }
 ],
 "BMW 1 Serisi": [ { "id": "E87", "label": "E87 (2004–2013)" }, { "id": "F20", "label": "F20 (2011–2019)" }, { "id": "F40", "label": "F40 (2019–2024)" }
 ],
 "BMW 3 Serisi": [ { "id": "E36", "label": "E36 (1990–2000)" }, { "id": "E46", "label": "E46 (1998–2006)" }, { "id": "E90", "label": "E90 (2005–2013)" }, { "id": "F30", "label": "F30 (2012–2019)" }, { "id": "G20", "label": "G20 (2018–)" }
 ],
 "BMW 5 Serisi": [ { "id": "E39", "label": "E39 (1995–2003)" }, { "id": "E60", "label": "E60 (2003–2010)" }, { "id": "F10", "label": "F10 (2010–2017)" }, { "id": "G30", "label": "G30 (2016–2023)" }, { "id": "G60", "label": "G60 (2023–)" }
 ],
 "BMW M3": [ { "id": "E30", "label": "E30 (1986–1991)" }, { "id": "E36", "label": "E36 (1992–1999)" }, { "id": "E46", "label": "E46 (2000–2006)" }, { "id": "E90", "label": "E90/E92/E93 (2007–2013)" }, { "id": "F80", "label": "F80 (2014–2018)" }, { "id": "G80", "label": "G80 (2020–)" }
 ],
 "BMW X1": [ { "id": "E84", "label": "E84 (2009–2015)" }, { "id": "F48", "label": "F48 (2015–2022)" }, { "id": "U11", "label": "U11 (2022–)" }
 ],
 "BMW X3": [ { "id": "E83", "label": "E83 (2003–2010)" }, { "id": "F25", "label": "F25 (2010–2017)" }, { "id": "G01", "label": "G01 (2017–2024)" }
 ],
 "BMW X5": [ { "id": "E53", "label": "E53 (1999–2006)" }, { "id": "E70", "label": "E70 (2006–2013)" }, { "id": "F15", "label": "F15 (2013–2018)" }, { "id": "G05", "label": "G05 (2018–)" }
 ],
 "Mercedes-Benz A Serisi": [ { "id": "W169", "label": "W169 (2004–2012)" }, { "id": "W176", "label": "W176 (2012–2018)" }, { "id": "W177", "label": "W177 (2018–)" }
 ],
 "Mercedes-Benz AMG GT": [ { "id": "C190", "label": "C190/R190 (2014–2021)" }, { "id": "X290", "label": "X290 4 kapılı (2018–)" }, { "id": "C192", "label": "C192 (2023–)" }
 ],
 "Mercedes-Benz C Serisi": [ { "id": "W203", "label": "W203 (2000–2007)" }, { "id": "W204", "label": "W204 (2007–2014)" }, { "id": "W205", "label": "W205 (2014–2021)" }, { "id": "W206", "label": "W206 (2021–)" }
 ],
 "Mercedes-Benz CLA": [ { "id": "C117", "label": "C117 (2013–2019)" }, { "id": "C118", "label": "C118 (2019–)" }
 ],
 "Mercedes-Benz E Serisi": [ { "id": "W211", "label": "W211 (2002–2009)" }, { "id": "W212", "label": "W212 (2009–2016)" }, { "id": "W213", "label": "W213 (2016–2023)" }, { "id": "W214", "label": "W214 (2023–)" }
 ],
 "Mercedes-Benz G Serisi": [ { "id": "W463", "label": "W463 (1989–2018)" }, { "id": "W463A", "label": "W463A (2018–)" }
 ],
 "Mercedes-Benz GLA": [ { "id": "X156", "label": "X156 (2013–2020)" }, { "id": "H247", "label": "H247 (2020–)" }
 ],
 "Mercedes-Benz GLC": [ { "id": "X253", "label": "X253 (2015–2022)" }, { "id": "X254", "label": "X254 (2022–)" }
 ],
 "Porsche 911": [ { "id": "964", "label": "964 (1989–1994)" }, { "id": "993", "label": "993 (1993–1998)" }, { "id": "996", "label": "996 (1997–2004)" }, { "id": "997", "label": "997 (2004–2012)" }, { "id": "991", "label": "991 (2011–2019)" }, { "id": "992", "label": "992 (2018–)" }
 ],
 "Porsche Boxster": [ { "id": "986", "label": "986 (1996–2004)" }, { "id": "987", "label": "987 (2004–2012)" }, { "id": "981", "label": "981 (2012–2016)" }, { "id": "718", "label": "718 (2016–)" }
 ],
 "Porsche Cayenne": [ { "id": "9PA", "label": "9PA (2002–2010)" }, { "id": "92A", "label": "92A (2010–2017)" }, { "id": "9YA", "label": "9YA (2017–)" }
 ],
 "Volvo S60": [ { "id": "I", "label": "I (2000–2009)" }, { "id": "II", "label": "II (2010–2018)" }, { "id": "III", "label": "III (2018–)" }
 ],
 "Volvo V40": [ { "id": "I", "label": "I (1995–2004)" }, { "id": "II", "label": "II (2012–2019)" }
 ],
 "Volvo XC60": [ { "id": "I", "label": "I (2008–2017)" }, { "id": "II", "label": "II (2017–)" }
 ],
 "Volvo XC90": [ { "id": "I", "label": "I (2002–2014)" }, { "id": "II", "label": "II (2014–)" }
 ],
 "Suzuki Swift": [ { "id": "I", "label": "I (2004–2010)" }, { "id": "II", "label": "II (2010–2016)" }, { "id": "III", "label": "III (2016–2023)" }, { "id": "IV", "label": "IV (2023–)" }
 ],
 "Suzuki Swift Sport": [ { "id": "I", "label": "I (2005–2010)" }, { "id": "II", "label": "II (2011–2017)" }, { "id": "III", "label": "III (2017–2023)" }
 ],
 "Suzuki Jimny": [ { "id": "III", "label": "III (1998–2018)" }, { "id": "IV", "label": "IV (2018–)" }
 ],
 "Fiat 500": [ { "id": "1957", "label": "Nuova 500 (1957–1975)" }, { "id": "2007", "label": "500 (2007–)" }
 ],
 "Toyota C-HR": [ { "id": "I", "label": "I (2016–2023)" }, { "id": "II", "label": "II (2023–)" }
 ],
 "Toyota Yaris": [ { "id": "I", "label": "I (1999–2005)" }, { "id": "II", "label": "II (2005–2011)" }, { "id": "III", "label": "III (2011–2020)" }, { "id": "IV", "label": "IV (2020–)" }, { "id": "XP130", "label": "XP130 (2010–2020)" }
 ],
 "Volkswagen Passat": [ { "id": "B5", "label": "B5 (1996–2005)" }, { "id": "B6", "label": "B6 (2005–2010)" }, { "id": "B7", "label": "B7 (2010–2014)" }, { "id": "B8", "label": "B8 (2014–2023)" }, { "id": "B9", "label": "B9 (2023–)" }
 ],
 "Volkswagen Golf": [ { "id": "IV", "label": "Golf IV (1997–2003)" }, { "id": "V", "label": "Golf V (2003–2008)" }, { "id": "VI", "label": "Golf VI (2008–2012)" }, { "id": "VII", "label": "Golf VII (2012–2019)" }, { "id": "VIII", "label": "Golf VIII (2019–)" }, { "id": "Mk1", "label": "Mk1 (1974–1983)" }, { "id": "Mk2", "label": "Mk2 (1983–1992)" }, { "id": "Mk3", "label": "Mk3 (1991–1997)" }
 ],
 "Volkswagen Golf GTD": [ { "id": "VI", "label": "Golf VI GTD (2009–2012)" }, { "id": "VII", "label": "Golf VII GTD (2013–2020)" }, { "id": "VIII", "label": "Golf VIII GTD (2020–)" }
 ],
 "Volkswagen Polo": [ { "id": "III", "label": "Polo III (1994–2001)" }, { "id": "IV", "label": "Polo IV (2001–2009)" }, { "id": "V", "label": "Polo V (2009–2017)" }, { "id": "VI", "label": "Polo VI (2017–)" }
 ],
 "Honda Civic": [ { "id": "VI", "label": "VI (1995–2000)" }, { "id": "VII", "label": "VII (2000–2005)" }, { "id": "VIII", "label": "VIII (2005–2011)" }, { "id": "IX", "label": "IX (2011–2015)" }, { "id": "X", "label": "X (2015–2021)" }, { "id": "XI", "label": "XI (2021–)" }
 ],
 "Nissan Juke": [ { "id": "I", "label": "I (2010–2019)" }, { "id": "II", "label": "II (2019–)" }
 ],
 "Nissan Qashqai": [ { "id": "J10", "label": "J10 (2006–2013)" }, { "id": "J11", "label": "J11 (2013–2021)" }, { "id": "J12", "label": "J12 (2021–)" }
 ],
 "Ford Fiesta": [ { "id": "Mk3", "label": "Mk3 (1989–1995)" }, { "id": "Mk4", "label": "Mk4 (1995–2002)" }, { "id": "Mk6", "label": "Mk6 (2002–2008)" }, { "id": "Mk7", "label": "Mk7 (2008–2017)" }, { "id": "Mk8", "label": "Mk8 (2017–2023)" }
 ],
 "Ford Mustang": [ { "id": "I", "label": "I (1964–1973)" }, { "id": "II", "label": "II (1974–1978)" }, { "id": "III", "label": "III Fox (1979–1993)" }, { "id": "IV", "label": "IV SN95 (1994–2004)" }, { "id": "V", "label": "V (2005–2014)" }, { "id": "VI", "label": "VI (2015–2023)" }, { "id": "VII", "label": "VII (2024–)" }
 ],
 "Hyundai i10": [ { "id": "I", "label": "I (2007–2013)" }, { "id": "II", "label": "II (2013–2019)" }, { "id": "III", "label": "III (2019–)" }
 ],
 "Hyundai i20": [ { "id": "I", "label": "I (2008–2014)" }, { "id": "II", "label": "II (2014–2020)" }, { "id": "III", "label": "III (2020–)" }
 ],
 "BMW Z4": [ { "id": "E85", "label": "E85/E86 (2002–2008)" }, { "id": "E89", "label": "E89 (2009–2016)" }, { "id": "G29", "label": "G29 (2018–)" }
 ],
 "Mazda MX-5": [ { "id": "NA", "label": "NA (1989–1997)" }, { "id": "NB", "label": "NB (1998–2005)" }, { "id": "NC", "label": "NC (2005–2015)" }, { "id": "ND", "label": "ND (2015–)" }
 ],
 "Jeep Wrangler": [ { "id": "YJ", "label": "YJ (1987–1995)" }, { "id": "TJ", "label": "TJ (1996–2006)" }, { "id": "JK", "label": "JK (2007–2018)" }, { "id": "JL", "label": "JL (2018–)" }
 ],
 "Chevrolet Corvette": [ { "id": "C1", "label": "C1 (1953–1962)" }, { "id": "C2", "label": "C2 (1963–1967)" }, { "id": "C3", "label": "C3 (1968–1982)" }, { "id": "C4", "label": "C4 (1984–1996)" }, { "id": "C5", "label": "C5 (1997–2004)" }, { "id": "C6", "label": "C6 (2005–2013)" }, { "id": "C7", "label": "C7 (2014–2019)" }, { "id": "C8", "label": "C8 (2020–)" }
 ],
 "Dacia Duster": [ { "id": "I", "label": "I (2010–2017)" }, { "id": "II", "label": "II (2017–2023)" }, { "id": "III", "label": "III (2024–)" }
 ],
 "Skoda Octavia RS": [ { "id": "I", "label": "I RS (2000–2005)" }, { "id": "II", "label": "II RS (2005–2013)" }, { "id": "III", "label": "III RS (2013–2020)" }, { "id": "IV", "label": "IV RS (2020–)" }, { "id": "1Z", "label": "1Z (2004–2013)" }, { "id": "5E", "label": "5E (2012–2020)" }
 ],
 "Skoda Octavia": [ { "id": "I", "label": "I (1996–2010)" }, { "id": "II", "label": "II (2004–2013)" }, { "id": "III", "label": "III (2012–2020)" }, { "id": "IV", "label": "IV (2019–)" }
 ],
 "Mini Cooper": [ { "id": "Classic", "label": "Classic (1961–2000)" }, { "id": "R50", "label": "R50/R53 (2001–2006)" }, { "id": "R56", "label": "R56 (2006–2013)" }, { "id": "F56", "label": "F56 (2014–2023)" }, { "id": "J01", "label": "J01 (2023–)" }
 ],
 "Peugeot 3008": [ { "id": "I", "label": "I (2008–2016)" }, { "id": "II", "label": "II (2016–2023)" }, { "id": "III", "label": "III (2024–)" }
 ],
 "Chevrolet Camaro": [ { "id": "Gen 1", "label": "Gen 1 (1967–1969)" }, { "id": "Gen 2", "label": "Gen 2 (1970–1981)" }, { "id": "Gen 3", "label": "Gen 3 (1982–1992)" }, { "id": "Gen 4", "label": "Gen 4 (1993–2002)" }, { "id": "Gen 5", "label": "Gen 5 (2010–2015)" }, { "id": "Gen 6", "label": "Gen 6 (2016–2024)" }
 ],
 "Ford Focus": [ { "id": "Mk1", "label": "Mk1 (1998–2004)" }, { "id": "Mk2", "label": "Mk2 (2004–2010)" }, { "id": "Mk3", "label": "Mk3 (2010–2018)" }, { "id": "Mk4", "label": "Mk4 (2018–)" }
 ],
 "Ford Fiesta ST": [ { "id": "Mk6", "label": "Mk6 (2008–2017)" }, { "id": "Mk7", "label": "Mk7 (2017–2023)" }
 ],
 "Ford Kuga": [ { "id": "Mk1", "label": "Mk1 (2008–2012)" }, { "id": "Mk2", "label": "Mk2 (2012–2019)" }, { "id": "Mk3", "label": "Mk3 (2019–)" }
 ],
 "Ford Mondeo": [ { "id": "Mk1", "label": "Mk1 (1993–1996)" }, { "id": "Mk2", "label": "Mk2 (1996–2000)" }, { "id": "Mk3", "label": "Mk3 (2000–2007)" }, { "id": "Mk4", "label": "Mk4 (2007–2014)" }, { "id": "Mk5", "label": "Mk5 (2014–2022)" }
 ],
 "Honda CR-V": [ { "id": "Gen 1", "label": "Gen 1 (1995–2001)" }, { "id": "Gen 2", "label": "Gen 2 (2001–2006)" }, { "id": "Gen 3", "label": "Gen 3 (2006–2011)" }, { "id": "Gen 4", "label": "Gen 4 (2011–2016)" }, { "id": "Gen 5", "label": "Gen 5 (2017–2022)" }, { "id": "Gen 6", "label": "Gen 6 (2022–)" }
 ],
 "Honda Civic Type R": [ { "id": "EK9", "label": "EK9 (1997–2000)" }, { "id": "EP3", "label": "EP3 (2001–2005)" }, { "id": "FN2", "label": "FN2 (2007–2010)" }, { "id": "FK2", "label": "FK2 (2015–2017)" }, { "id": "FK8", "label": "FK8 (2017–2022)" }, { "id": "FL5", "label": "FL5 (2022–)" }
 ],
 "Honda Accord": [ { "id": "Gen 8", "label": "Gen 8 (2008–2012)" }, { "id": "Gen 9", "label": "Gen 9 (2012–2017)" }, { "id": "Gen 10", "label": "Gen 10 (2017–2022)" }, { "id": "Gen 11", "label": "Gen 11 (2022–)" }
 ],
 "Hyundai Accent": [ { "id": "X3", "label": "X3 (1994–1999)" }, { "id": "LC", "label": "LC (1999–2005)" }, { "id": "MC", "label": "MC (2005–2010)" }, { "id": "RB", "label": "RB (2011–2017)" }, { "id": "HC", "label": "HC (2017–2022)" }
 ],
 "Hyundai Elantra": [ { "id": "HD", "label": "HD (2006–2011)" }, { "id": "MD", "label": "MD (2010–2015)" }, { "id": "AD", "label": "AD (2015–2020)" }, { "id": "CN7", "label": "CN7 (2020–)" }
 ],
 "Hyundai Kona": [ { "id": "OS", "label": "OS (2017–2023)" }, { "id": "SX2", "label": "SX2 (2023–)" }
 ],
 "Hyundai Tucson": [ { "id": "JM", "label": "JM (2004–2009)" }, { "id": "LM", "label": "LM (2009–2015)" }, { "id": "TL", "label": "TL (2015–2020)" }, { "id": "NX4", "label": "NX4 (2020–)" }
 ],
 "Jeep Compass": [ { "id": "MK", "label": "MK (2006–2016)" }, { "id": "MP", "label": "MP (2017–)" }
 ],
 "Kia Rio": [ { "id": "DC", "label": "DC (2000–2005)" }, { "id": "JB", "label": "JB (2005–2011)" }, { "id": "UB", "label": "UB (2011–2017)" }, { "id": "YB", "label": "YB (2017–2023)" }
 ],
 "Kia Sorento": [ { "id": "BL", "label": "BL (2002–2009)" }, { "id": "XM", "label": "XM (2009–2014)" }, { "id": "UM", "label": "UM (2014–2020)" }, { "id": "MQ4", "label": "MQ4 (2020–)" }
 ],
 "Kia Sportage": [ { "id": "JA", "label": "JA (1993–2002)" }, { "id": "KM", "label": "KM (2004–2010)" }, { "id": "SL", "label": "SL (2010–2015)" }, { "id": "QL", "label": "QL (2015–2021)" }, { "id": "NQ5", "label": "NQ5 (2021–)" }
 ],
 "Mazda 3": [ { "id": "BK", "label": "BK (2003–2009)" }, { "id": "BL", "label": "BL (2009–2013)" }, { "id": "BM", "label": "BM (2013–2019)" }, { "id": "BP", "label": "BP (2019–)" }
 ],
 "Mazda 6": [ { "id": "GG", "label": "GG (2002–2007)" }, { "id": "GH", "label": "GH (2007–2012)" }, { "id": "GJ", "label": "GJ (2012–)" }
 ],
 "Mazda CX-5": [ { "id": "KE", "label": "KE (2012–2017)" }, { "id": "KF", "label": "KF (2017–2024)" }, { "id": "KH", "label": "KH (2024–)" }
 ],
 "Mitsubishi ASX": [ { "id": "Gen 1", "label": "Gen 1 (2010–2022)" }, { "id": "Gen 2", "label": "Gen 2 (2023–)" }
 ],
 "Mitsubishi Outlander": [ { "id": "Gen 1", "label": "Gen 1 (2001–2006)" }, { "id": "Gen 2", "label": "Gen 2 (2006–2012)" }, { "id": "Gen 3", "label": "Gen 3 (2012–2021)" }, { "id": "Gen 4", "label": "Gen 4 (2021–)" }
 ],
 "Nissan GT-R": [ { "id": "R32", "label": "R32 (1989–1994)" }, { "id": "R33", "label": "R33 (1995–1998)" }, { "id": "R34", "label": "R34 (1999–2002)" }, { "id": "R35", "label": "R35 (2007–2024)" }
 ],
 "Nissan Micra": [ { "id": "K10", "label": "K10 (1982–1992)" }, { "id": "K11", "label": "K11 (1992–2002)" }, { "id": "K12", "label": "K12 (2002–2010)" }, { "id": "K13", "label": "K13 (2010–2016)" }, { "id": "K14", "label": "K14 (2016–2023)" }
 ],
 "Nissan X-Trail": [ { "id": "T30", "label": "T30 (2000–2007)" }, { "id": "T31", "label": "T31 (2007–2013)" }, { "id": "T32", "label": "T32 (2013–2021)" }, { "id": "T33", "label": "T33 (2021–)" }
 ],
 "Seat Ibiza FR": [ { "id": "6J", "label": "6J (2008–2017)" }, { "id": "6F", "label": "6F (2017–)" }
 ],
 "Seat Ibiza": [ { "id": "021A", "label": "021A (1984–1993)" }, { "id": "6K", "label": "6K (1993–2002)" }, { "id": "6L", "label": "6L (2002–2008)" }, { "id": "6J", "label": "6J (2008–2017)" }, { "id": "6F", "label": "6F (2017–)" }
 ],
 "Seat Leon": [ { "id": "1M", "label": "1M (1999–2005)" }, { "id": "1P", "label": "1P (2005–2012)" }, { "id": "5F", "label": "5F (2012–2020)" }, { "id": "KL", "label": "KL (2020–)" }
 ],
 "Skoda Fabia": [ { "id": "6Y", "label": "6Y (1999–2007)" }, { "id": "5J", "label": "5J (2007–2014)" }, { "id": "NJ", "label": "NJ (2014–2021)" }, { "id": "PJ", "label": "PJ (2021–)" }
 ],
 "Skoda Kodiaq": [ { "id": "NS", "label": "NS (2016–2023)" }, { "id": "Gen 2", "label": "Gen 2 (2024–)" }
 ],
 "Skoda Superb": [ { "id": "I", "label": "I (2001–2008)" }, { "id": "II", "label": "II (2008–2015)" }, { "id": "III", "label": "III (2015–2023)" }, { "id": "IV", "label": "IV (2023–)" }
 ],
 "Suzuki Vitara": [ { "id": "ET/TA", "label": "ET/TA (1988–2005)" }, { "id": "LY", "label": "LY (2014–)" }
 ],
 "Tesla Model 3": [ { "id": "2017", "label": "2017 (2017–2023)" }, { "id": "Highland", "label": "Highland (2023–)" }
 ],
 "Tesla Model S": [ { "id": "2012", "label": "2012 (2012–2016)" }, { "id": "2016", "label": "2016 (2016–2021)" }, { "id": "2021", "label": "2021 (2021–)" }
 ],
 "Tesla Model Y": [ { "id": "2020", "label": "2020 (2020–2024)" }, { "id": "2025", "label": "2025 (2025–)" }
 ],
 "Toyota Auris": [ { "id": "E150", "label": "E150 (2006–2012)" }, { "id": "E180", "label": "E180 (2012–2018)" }
 ],
 "Toyota Corolla": [ { "id": "E100", "label": "E100 (1991–2002)" }, { "id": "E110", "label": "E110 (1995–2002)" }, { "id": "E120", "label": "E120 (2000–2006)" }, { "id": "E150", "label": "E150 (2006–2013)" }, { "id": "E170", "label": "E170 (2013–2019)" }, { "id": "E210", "label": "E210 (2018–)" }
 ],
 "Toyota GR Yaris": [ { "id": "2020", "label": "2020 (2020–2023)" }, { "id": "2024", "label": "2024 (2024–)" }
 ],
 "Toyota Hilux": [ { "id": "N50", "label": "N50 (1983–1988)" }, { "id": "N80", "label": "N80 (1988–1997)" }, { "id": "N140", "label": "N140 (1997–2005)" }, { "id": "AN10", "label": "AN10 (2004–2015)" }, { "id": "AN120", "label": "AN120 (2015–2025)" }, { "id": "AN220", "label": "AN220 (2025–)" }
 ],
 "Toyota RAV4": [ { "id": "XA10", "label": "XA10 (1994–2000)" }, { "id": "XA20", "label": "XA20 (2000–2005)" }, { "id": "XA30", "label": "XA30 (2005–2012)" }, { "id": "XA40", "label": "XA40 (2012–2018)" }, { "id": "XA50", "label": "XA50 (2018–)" }
 ],
 "Toyota Supra": [ { "id": "A60", "label": "A60 (1981–1986)" }, { "id": "A70", "label": "A70 (1986–1993)" }, { "id": "A80", "label": "A80 (1993–2002)" }, { "id": "A90", "label": "A90 (2019–)" }
 ],
 "Volkswagen Beetle": [ { "id": "A4", "label": "A4 (1997–2010)" }, { "id": "A5", "label": "A5 (2011–2019)" }
 ],
 "Volkswagen T-Roc": [ { "id": "I", "label": "I (2017–2025)" }, { "id": "II", "label": "II (2025–)" }
 ],
 "Volkswagen Tiguan": [ { "id": "I", "label": "I (2007–2016)" }, { "id": "II", "label": "II (2016–2024)" }, { "id": "III", "label": "III (2024–)" }
 ],
 "Volkswagen Golf GTI": [ { "id": "Mk1", "label": "Mk1 (1974–1983)" }, { "id": "Mk2", "label": "Mk2 (1983–1992)" }, { "id": "Mk3", "label": "Mk3 (1991–1997)" }, { "id": "Mk4", "label": "Mk4 (1997–2003)" }, { "id": "Mk5", "label": "Mk5 (2003–2008)" }, { "id": "Mk6", "label": "Mk6 (2008–2012)" }, { "id": "Mk7", "label": "Mk7 (2012–2019)" }, { "id": "Mk8", "label": "Mk8 (2019–)" }
 ],
 "Volkswagen Golf R": [ { "id": "Mk5", "label": "Mk5 R32 (2003–2008)" }, { "id": "Mk6", "label": "Mk6 (2008–2012)" }, { "id": "Mk7", "label": "Mk7 (2012–2019)" }, { "id": "Mk8", "label": "Mk8 (2019–)" }
 ] };
