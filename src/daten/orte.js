// Lage der Marken außerhalb des Kopfes: [x, y, z] in mm im Modellraum (x > 0: links, y < 0: vorn).
// Abgelesen am Modell, möglichst am durchziehenden Leiter. Kennpunkte der Dermatome liegen auf der Hautoberfläche.
export const orte = {
  'canalis-inguinalis': [42, -53, 878], 'anulus-inguinalis-profundus': [58, -40, 903], 'anulus-inguinalis-superficialis': [25, -58, 852],
  'fossa-inguinalis-lateralis': [63, -46, 916], 'fossa-inguinalis-medialis': [33, -56, 888], 'fossa-supravesicalis': [9, -58, 885],
  'trigonum-sternocostale': [18, -98, 1222], 'trigonum-lumbocostale': [62, 56, 1122], 'trigonum-suboccipitale': [23, 52, 1536], 'foramen-intervertebrale': [25, 22, 1003],
  'trigonum-lumbale': [100, 68, 1016], 'spatium-intercostale': [134, -5, 1283],
  'fossa-axillaris': [130, 14, 1335], 'spatium-axillare-laterale': [156, 37, 1356], 'spatium-axillare-mediale': [130, 50, 1350], 'incisura-scapulae': [99, 43, 1401],
  'trigonum-clavipectorale': [112, -20, 1388], 'trizepsschlitz': [199, 46, 1250], 'sulcus-bicipitalis-medialis': [183, 24, 1235], 'fossa-cubitalis': [220, -2, 1118],
  'sulcus-nervi-ulnaris': [186, 45, 1112], 'canalis-supinatorius': [252, 22, 1076], 'foveola-radialis': [300, -9, 848], 'canalis-carpi': [257, -32, 848], 'canalis-ulnaris': [250, -36, 843],
  'lacuna-musculorum': [74, -34, 906], 'lacuna-vasorum': [48, -44, 884], 'canalis-femoralis': [32, -48, 868], 'hiatus-saphenus': [36, -57, 833], 'trigonum-femorale': [60, -60, 800],
  'canalis-obturatorius': [41, -10, 865], 'foramen-ischiadicum-majus': [52, 53, 892], 'foramen-suprapiriforme': [52, 47, 917], 'foramen-infrapiriforme': [52, 60, 868], 'foramen-ischiadicum-minus': [44, 55, 850], 'canalis-pudendalis': [48, 52, 829],
  'canalis-adductorius': [53, -30, 620], 'hiatus-adductorius': [64, 10, 567], 'fossa-poplitea': [78, 62, 485],
  'loge-cruris-anterior': [100, 5, 270], 'loge-cruris-lateralis': [121, 34, 270], 'loge-cruris-posterior-superficialis': [84, 86, 290], 'loge-cruris-posterior-profunda': [76, 45, 260], 'canalis-malleolaris': [58, 57, 66],
  'dermatom-c2': [26, 99, 1591], 'dermatom-c3': [80, 2, 1432], 'dermatom-c4': [148, 37, 1430], 'dermatom-c5': [246, 5, 1116], 'dermatom-c6': [329, -45, 803], 'dermatom-c7': [278, -37, 752], 'dermatom-c8': [238, -39, 768],
  'dermatom-th1': [204, 0, 1134], 'dermatom-th2': [135, 20, 1322], 'dermatom-th3': [82, -116, 1311], 'dermatom-th4': [82, -127, 1271], 'dermatom-th5': [82, -124, 1240], 'dermatom-th6': [82, -121, 1220], 'dermatom-th7': [82, -121, 1170],
  'dermatom-th8': [80, -114, 1120], 'dermatom-th9': [78, -107, 1069], 'dermatom-th10': [78, -103, 1018], 'dermatom-th11': [74, -101, 960], 'dermatom-th12': [68, -90, 902], 'dermatom-l1': [66, -67, 785], 'dermatom-l2': [62, -55, 670],
  'dermatom-l3': [23, 15, 461], 'dermatom-l4': [41, 40, 78], 'dermatom-l5': [110, -78, 30], 'dermatom-s1': [113, 65, 28], 'dermatom-s2': [79, 80, 482], 'dermatom-s3': [48, 137, 806], 'dermatom-s4-5': [9, 72, 806],
};
// Unpaare Öffnungen.
export const orteMitte = {
  'anulus-umbilicalis': [0, -100, 1018], 'hiatus-aorticus': [5, -8, 1142], 'hiatus-oesophageus': [8, -24, 1196], 'foramen-venae-cavae': [-15, -20, 1250], 'canalis-vertebralis': [0, 25, 1062], 'apertura-thoracis-superior': [0, -6, 1412],
};
