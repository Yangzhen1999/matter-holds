const TRI_STANDARD_PRESETS={"A1h":{"length":30,"depth":25.980762,"height":15,"apex":33.33333333},"A1l":{"length":30,"depth":25.980762,"height":10,"apex":33.33333333},"A2h":{"length":42,"depth":36.373059,"height":22,"apex":33.33333333},"A2l":{"length":42,"depth":36.373059,"height":15,"apex":33.33333333},"A3h":{"length":56,"depth":48.497421,"height":29,"apex":33.33333543},"A3l":{"length":56,"depth":48.497421,"height":20,"apex":33.33333543},"A4h":{"length":84,"depth":72.746143,"height":35,"apex":33.33335571},"A4l":{"length":84,"depth":72.746143,"height":25,"apex":33.33335571},"A5h":{"length":112,"depth":96.994849,"height":40,"apex":33.33333333},"A5l":{"length":112,"depth":96.994849,"height":30,"apex":33.33333333},"A6h":{"length":142,"depth":122.97561,"height":60,"apex":33.33333333},"A6l":{"length":142,"depth":122.97561,"height":40,"apex":33.33333333}};
const SF_STANDARD_PRESETS={'SF-3':{length:50,depth:50,height:15,apex:50,apexX:50},'SF-1':{length:50,depth:50,height:15,apex:30,apexX:30},'SF-2':{length:50,depth:50,height:15,apex:50,apexX:32}};
const TA_STANDARD_PRESETS={"TA-1":{"length":41,"depth":161,"height":27,"apex":0},"TA-2":{"length":38,"depth":134,"height":22,"apex":0},"TA-3":{"length":29,"depth":110,"height":19,"apex":0},"TA-4":{"length":31.22,"depth":58.84,"height":22.03,"apex":0}};
const TA_ORIGINAL_SPLIT_SLOPES={"TA-1":0.22919233911455633,"TA-2":0.275373331484281,"TA-3":0.23727260068255157,"TA-4":0.22919233911455633};
const SJ_STANDARD_PRESETS={"SJ-1":{"length":80,"depth":26.028800010681152,"height":12,"apex":0,"apexX":69.37250019054859,"baseTipX":50.18365999584687,"mirrorY":false,"sjPair":false},"SJ-2":{"length":80,"depth":26.028800010681152,"height":12,"apex":0,"apexX":69.37250019054859,"baseTipX":50.18365999584687,"mirrorY":true,"sjPair":false},"SJ-12":{"length":80,"depth":26.028800010681152,"height":12,"apex":0,"apexX":69.37250019054859,"baseTipX":50.18365999584687,"mirrorY":false,"sjPair":true}};
const SN_STANDARD_PRESETS={"SN1":{"length":130,"depth":50,"height":14,"apex":0,"snProfile":"SN-2","snPair":true},"SN1L":{"length":130,"depth":50,"height":14,"apex":0,"snProfile":"SN-1","snPair":false},"SN1R":{"length":130,"depth":50,"height":14,"apex":0,"snProfile":"SN-2","snPair":false},"SN2":{"length":100,"depth":38.46153846153846,"height":12,"apex":0,"snProfile":"SN-4","snPair":true},"SN2L":{"length":100,"depth":38.46153846153846,"height":12,"apex":0,"snProfile":"SN-3","snPair":false},"SN2R":{"length":100,"depth":38.46153846153846,"height":12,"apex":0,"snProfile":"SN-4","snPair":false}};
const SN_PROFILES={"SN-1":{"vertices":[[0.2749999770751358,1,0],[0.9066667339129351,0.4659340937059037,0],[1,0.208791280840788,0],[0.8625000573121605,0,0],[0.3,0.10549451178246877,0],[0,0.3846154671449026,0],[0.22916666284585596,0.4065934904329169,0.9907048685605829],[0.32500002292486424,0.3196365022225979,1],[0.7997430581218667,0.15083517442168884,0.6354932779265587]],"triangles":[{"v":[0,5,6],"region":"edge"},{"v":[5,4,7],"region":"edge"},{"v":[5,7,6],"region":"edge"},{"v":[4,3,8],"region":"edge"},{"v":[4,8,7],"region":"edge"},{"v":[8,3,2],"region":"edge"},{"v":[8,2,1],"region":"edge"},{"v":[1,0,6],"region":"top"},{"v":[6,7,8],"region":"top"},{"v":[6,8,1],"region":"top"}]},"SN-2":{"vertices":[[0.7250000585300461,1,0],[0.0933333354729874,0.4659340937059037,0],[0,0.208791280840788,0],[0.1375000022566664,0,0],[0.7000000805235885,0.10549451178246877,0],[1,0.3846154671449026,0],[0.7708333286170199,0.4065934904329169,0.9907048685605829],[0.6750000566674008,0.3196365022225979,1],[0.20025695793511064,0.15083517442168884,0.6354932779265587]],"triangles":[{"v":[0,6,5],"region":"edge"},{"v":[5,6,7],"region":"edge"},{"v":[5,7,4],"region":"edge"},{"v":[4,7,8],"region":"edge"},{"v":[4,8,3],"region":"edge"},{"v":[8,2,3],"region":"edge"},{"v":[8,1,2],"region":"edge"},{"v":[6,0,1],"region":"top"},{"v":[1,8,7],"region":"top"},{"v":[1,7,6],"region":"top"}]},"SN-3":{"vertices":[[0.2749999761581421,1,0],[0.9066667556762695,0.4659340684885506,0],[1,0.20879121688041027,0],[0.8625000715255737,0,0],[0.30000001192092896,0.10549450570737921,0],[0,0.38461538014503643,0],[0.2291666865348816,0.4065934029745533,0.9907049037922028],[0.3250000476837158,0.3196364626423842,1],[0.7997430562973022,0.15083518807458923,0.6354933125760154]],"triangles":[{"v":[0,5,6],"region":"edge"},{"v":[5,4,7],"region":"edge"},{"v":[5,7,6],"region":"edge"},{"v":[4,3,8],"region":"edge"},{"v":[4,8,7],"region":"edge"},{"v":[8,3,2],"region":"edge"},{"v":[8,2,1],"region":"edge"},{"v":[1,0,6],"region":"top"},{"v":[6,7,8],"region":"top"},{"v":[6,8,1],"region":"top"}]},"SN-4":{"vertices":[[0.7250000701285932,1,0],[0.09333333452542629,0.4659340684885506,0],[0,0.20879121688041027,0],[0.13750000591389863,0,0],[0.700000092759733,0.10549450570737921,0],[1,0.38461538014503643,0],[0.7708333619715039,0.4065934029745533,0.9907049037922028],[0.6750000557862249,0.3196364626423842,1],[0.2002569645767679,0.15083518807458923,0.6354933125760154]],"triangles":[{"v":[0,6,5],"region":"edge"},{"v":[5,6,7],"region":"edge"},{"v":[5,7,4],"region":"edge"},{"v":[4,7,8],"region":"edge"},{"v":[4,8,3],"region":"edge"},{"v":[8,2,3],"region":"edge"},{"v":[8,1,2],"region":"edge"},{"v":[6,0,1],"region":"top"},{"v":[1,8,7],"region":"top"},{"v":[1,7,6],"region":"top"}]},"SN-5":{"vertices":[[0.27500002483526764,1,0],[0.9066666799121428,0.4659341652751465,0],[1,0.20879130813228933,0],[0.8625000372529015,0,0],[0.3,0.10549440615342495,0],[0,0.3846154044836007,0],[0.2291667370332584,0.4065935456709194,0.9907048793032038],[0.32499997516473234,0.319636383829696,1],[0.7997430046501555,0.15083510582656298,0.6354932392315084]],"triangles":[{"v":[0,5,6],"region":"edge"},{"v":[5,4,7],"region":"edge"},{"v":[5,7,6],"region":"edge"},{"v":[4,3,8],"region":"edge"},{"v":[4,8,7],"region":"edge"},{"v":[8,3,2],"region":"edge"},{"v":[8,2,1],"region":"edge"},{"v":[1,0,6],"region":"top"},{"v":[6,7,8],"region":"top"},{"v":[6,8,1],"region":"top"}]},"SN-6":{"vertices":[[0.7249999802870066,1,0],[0.09333333697583919,0.4659341652751465,0],[0,0.20879130813228933,0],[0.13750000364767986,0,0],[0.7000000055879351,0.10549440615342495,0],[1,0.3846154044836007,0],[0.7708332672353044,0.4065935456709194,0.9907048793032038],[0.6749999812183292,0.319636383829696,1],[0.20025693574041628,0.15083510582656298,0.6354932392315084]],"triangles":[{"v":[0,6,5],"region":"edge"},{"v":[5,6,7],"region":"edge"},{"v":[5,7,4],"region":"edge"},{"v":[4,7,8],"region":"edge"},{"v":[4,8,3],"region":"edge"},{"v":[8,2,3],"region":"edge"},{"v":[8,1,2],"region":"edge"},{"v":[6,0,1],"region":"top"},{"v":[1,8,7],"region":"top"},{"v":[1,7,6],"region":"top"}]}};
const SN_MODEL_ALIASES={"SN-1":"SN1L","SN-2":"SN1R","SN-3":"SN2L","SN-4":"SN2R","SN-5":"SN3L","SN-6":"SN3R"};
const AR_STANDARD_PRESETS={"AR-2":{"length":155,"depth":22,"height":10,"apex":0,"arProfile":"AR-2","arSlope":62.165946059449176,"aePair":false},"AR-1":{"length":117,"depth":22,"height":10,"apex":0,"arProfile":"AR-1","arSlope":60.23043374149113,"aePair":false},"AR-3":{"length":155,"depth":22,"height":10,"apex":0,"arProfile":"AR-3","arSlope":90,"aePair":false},"AE1":{"length":68,"depth":25,"height":7,"apex":0,"arProfile":"AE-1","arSlope":15.642246457208728,"aePair":true,"aeSlope":113.68205039078545},"AE1L":{"length":68,"depth":25,"height":7,"apex":0,"arProfile":"AE-1","arSlope":15.642246457208728,"aePair":false,"aeSlope":113.68205039078545},"AE1R":{"length":68,"depth":25,"height":7,"apex":0,"arProfile":"AE-2","arSlope":15.642246457208728,"aePair":false,"aeSlope":113.68205039078545},"AE2":{"length":110,"depth":61,"height":10,"apex":0,"arProfile":"AE-3","arSlope":9.309940174986037,"aePair":true,"aeSlope":119.01038416459356},"AE2L":{"length":110,"depth":61,"height":10,"apex":0,"arProfile":"AE-3","arSlope":9.309940174986037,"aePair":false,"aeSlope":119.01038416459356},"AE2R":{"length":110,"depth":61,"height":10,"apex":0,"arProfile":"AE-4","arSlope":9.309940174986037,"aePair":false,"aeSlope":119.01038416459356}};
const AR_PROFILES={"AR-1":{"vertices":[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0.14000000611329713,0.26000010295349185,1],[0.8599999938867029,0.26000010295349185,1]],"triangles":[{"v":[0,1,5],"region":"edge"},{"v":[0,5,4],"region":"edge"},{"v":[1,2,5],"region":"edge"},{"v":[3,0,4],"region":"edge"},{"v":[2,3,4],"region":"top"},{"v":[2,4,5],"region":"top"}]},"AR-2":{"vertices":[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0.1,0.24,1],[0.8999999677812736,0.24,1]],"triangles":[{"v":[0,1,5],"region":"edge"},{"v":[0,5,4],"region":"edge"},{"v":[1,2,5],"region":"edge"},{"v":[3,0,4],"region":"edge"},{"v":[2,3,4],"region":"top"},{"v":[2,4,5],"region":"top"}]},"AR-3":{"vertices":[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0.1,0,1],[0.8999999677812736,0,1]],"triangles":[{"v":[0,1,5],"region":"edge"},{"v":[0,5,4],"region":"edge"},{"v":[1,2,5],"region":"edge"},{"v":[3,0,4],"region":"edge"},{"v":[2,3,4],"region":"top"},{"v":[2,4,5],"region":"top"}]},"AE-1":{"vertices":[[1,0.8771932000000001,0],[0,0.8771932000000001,0],[0,0,0],[1,0,0],[0.23,1,1],[1,1,1]],"triangles":[{"v":[0,1,4],"region":"edge"},{"v":[0,4,5],"region":"edge"},{"v":[1,2,4],"region":"edge"},{"v":[3,0,5],"region":"edge"},{"v":[2,3,5],"region":"top"},{"v":[2,5,4],"region":"top"}]},"AE-2":{"vertices":[[0,0.8771932000000001,0],[1,0.8771932000000001,0],[1,0,0],[0,0,0],[0,1,1],[0.77,1,1]],"triangles":[{"v":[0,4,5],"region":"edge"},{"v":[0,5,1],"region":"edge"},{"v":[1,5,2],"region":"edge"},{"v":[3,4,0],"region":"edge"},{"v":[2,5,4],"region":"top"},{"v":[2,4,3],"region":"top"}]},"AE-3":{"vertices":[[1,0.9090908196721311,0],[0,0.9090908196721311,0],[0,0,0],[1,0,0],[0.2,1,1],[1,1,1]],"triangles":[{"v":[0,1,4],"region":"edge"},{"v":[0,4,5],"region":"edge"},{"v":[1,2,4],"region":"edge"},{"v":[3,0,5],"region":"edge"},{"v":[2,3,5],"region":"top"},{"v":[2,5,4],"region":"top"}]},"AE-4":{"vertices":[[0,0.9090908196721311,0],[1,0.9090908196721311,0],[1,0,0],[0,0,0],[0,1,1],[0.8,1,1]],"triangles":[{"v":[0,4,5],"region":"edge"},{"v":[0,5,1],"region":"edge"},{"v":[1,5,2],"region":"edge"},{"v":[3,4,0],"region":"edge"},{"v":[2,5,4],"region":"top"},{"v":[2,4,3],"region":"top"}]}};
const PE_STANDARD_PRESETS={"PE1":{"length":138.666672,"depth":60.811608,"height":23,"apex":0,"peProfile":"PE-1","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE1L":{"length":138.666672,"depth":60.811608,"height":23,"apex":0,"peProfile":"PE-1","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE1R":{"length":138.666672,"depth":60.811608,"height":23,"apex":0,"peProfile":"PE-1","pePair":false,"peHand":"R","peBase":null,"peTop":null},"PE2":{"length":121.33334,"depth":53.21015,"height":20,"apex":0,"peProfile":"PE-2","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE2L":{"length":121.33334,"depth":53.21015,"height":20,"apex":0,"peProfile":"PE-2","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE2R":{"length":121.33334,"depth":53.21015,"height":20,"apex":0,"peProfile":"PE-2","pePair":false,"peHand":"R","peBase":null,"peTop":null},"PE3":{"length":103.999996,"depth":45.608705,"height":18,"apex":0,"peProfile":"PE-3","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE3L":{"length":103.999996,"depth":45.608705,"height":18,"apex":0,"peProfile":"PE-3","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE3R":{"length":103.999996,"depth":45.608705,"height":18,"apex":0,"peProfile":"PE-3","pePair":false,"peHand":"R","peBase":null,"peTop":null},"PE4":{"length":86.666673,"depth":38.007255,"height":15,"apex":0,"peProfile":"PE-4","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE4L":{"length":86.666673,"depth":38.007255,"height":15,"apex":0,"peProfile":"PE-4","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE4R":{"length":86.666673,"depth":38.007255,"height":15,"apex":0,"peProfile":"PE-4","pePair":false,"peHand":"R","peBase":null,"peTop":null},"PE5":{"length":69.333331,"depth":30.405805,"height":13.333334,"apex":0,"peProfile":"PE-5","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE5L":{"length":69.333331,"depth":30.405805,"height":13.333334,"apex":0,"peProfile":"PE-5","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE5R":{"length":69.333331,"depth":30.405805,"height":13.333334,"apex":0,"peProfile":"PE-5","pePair":false,"peHand":"R","peBase":null,"peTop":null},"PE6":{"length":51.999998,"depth":22.80435,"height":10,"apex":0,"peProfile":"PE-6","pePair":true,"peHand":"L","peBase":null,"peTop":null},"PE6L":{"length":51.999998,"depth":22.80435,"height":10,"apex":0,"peProfile":"PE-6","pePair":false,"peHand":"L","peBase":null,"peTop":null},"PE6R":{"length":51.999998,"depth":22.80435,"height":10,"apex":0,"peProfile":"PE-6","pePair":false,"peHand":"R","peBase":null,"peTop":null}};
const PE_PROFILES={"PE-1":{"vertices":[[0.9887123707902806,0.44232605461522045,0],[0.3365384726977997,0,0],[0,0.9999997059542717,0],[1,1,0],[0.4017558668054595,0.4938035621140604,1],[0.7792064934214743,0.629386822276973,0.7321528336028021]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]},"PE-2":{"vertices":[[0.9887123709982186,0.4423261294080856,0],[0.3365384972011077,0,0],[0,0.9999998879825651,0],[1,1,0],[0.4017558716855838,0.4938035735634037,1],[0.7792064606453517,0.6293869002947095,0.7321528846359556]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]},"PE-3":{"vertices":[[0.9887124846059537,0.44232606639604877,0],[0.33653849680748343,0,0],[0,0.9999997386260171,0],[1,1,0],[0.4017558382751699,0.49380354164360585,1],[0.7792065062598634,0.6293868519215757,0.7321528236247178]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]},"PE-4":{"vertices":[[0.9887123712754694,0.4423260867528205,0],[0.3365385270065759,0,0],[0,0.9999997647634185,0],[1,1,0],[0.40175595269821607,0.49380361360242986,1],[0.779206416943857,0.6293868436963085,0.7321528276159517]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]},"PE-5":{"vertices":[[0.9887124560307377,0.4423261172879771,0],[0.3365385051425449,0,0],[0,0.9999997059542788,0],[1,1,0],[0.4017558819631131,0.4938035255101816,1],[0.7792065221696725,0.6293868313584079,0.7321528336028021]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]},"PE-6":{"vertices":[[0.9887124846059537,0.44232612420231915,0],[0.33653838218316234,0,0],[0,0.9999997386259829,0],[1,1,0],[0.40175595289949095,0.493803475490305,1],[0.7792065062598634,0.6293868034872522,0.7321528236247178]],"triangles":[{"v":[0,5,4],"region":"edge"},{"v":[0,4,1],"region":"edge"},{"v":[1,4,2],"region":"edge"},{"v":[3,5,0],"region":"edge"},{"v":[2,4,5],"region":"top"},{"v":[2,5,3],"region":"top"}]}};
const RI_STANDARD_PRESETS={"RI-1":{"length":150.000006,"depth":67.500001,"height":20,"apex":0,"riProfile":"RI-1","riInset":0.28,"riShoulder":0.6,"riBase":null,"riTop":null}};
const RI_PROFILES={"RI-1":{"vertices":[[0,1,0],[1,1,0],[0.9215650192274643,0.3223441649835346,0],[0.49999998013178587,0,0],[0.0784349410361075,0.3223441649835346,0],[0.13420676651768818,0.4626343786692729,0.7203010424049189],[0.49999998013178587,0.25397079513742665,1],[0.8657931937458836,0.4626343786692729,0.7203010424049189]],"triangles":[{"v":[1,0,5],"region":"top"},{"v":[5,6,7],"region":"top"},{"v":[5,7,1],"region":"top"},{"v":[1,7,2],"region":"edge"},{"v":[2,7,6],"region":"edge"},{"v":[2,6,3],"region":"edge"},{"v":[3,6,5],"region":"edge"},{"v":[3,5,4],"region":"edge"},{"v":[4,5,0],"region":"edge"}]},"RI-2":{"vertices":[[0,1,1.0159881310911875e-7],[1,1,1.0159881310911875e-7],[0.866896834125334,0.2819751179392978,1.6933135518186458e-8],[0.5,0,0],[0.13310316587466595,0.2819751179392978,1.6933135518186458e-8],[0.13606486773131918,0.4626343777397403,0.7203011090797369],[0.5,0.253970767985453,1],[0.8639351322686808,0.4626343777397403,0.7203011090797369]],"triangles":[{"v":[1,0,5],"region":"top"},{"v":[5,6,7],"region":"top"},{"v":[5,7,1],"region":"top"},{"v":[1,7,2],"region":"edge"},{"v":[2,7,6],"region":"edge"},{"v":[2,6,3],"region":"edge"},{"v":[3,6,5],"region":"edge"},{"v":[3,5,4],"region":"edge"},{"v":[4,5,0],"region":"edge"}]},"RI-3":{"vertices":[[0,1,8.278421871193219e-8],[1,1,8.278421871193219e-8],[0.8655897422375621,0.283090045963834,0],[0.5000000403173361,0,8.278421871193219e-8],[0.1344103383971101,0.283090045963834,0],[0.13878976871798854,0.4626343191165185,0.720301182233149],[0.5000000403173361,0.2539708176537294,1],[0.8612103119166837,0.4626343191165185,0.720301182233149]],"triangles":[{"v":[1,0,5],"region":"top"},{"v":[5,6,7],"region":"top"},{"v":[5,7,1],"region":"top"},{"v":[1,7,2],"region":"edge"},{"v":[2,7,6],"region":"edge"},{"v":[2,6,3],"region":"edge"},{"v":[3,6,5],"region":"edge"},{"v":[3,5,4],"region":"edge"},{"v":[4,5,0],"region":"edge"}]}};
const QUAD_STANDARD_PRESETS={"Q1":{"length":100,"depth":130,"height":30,"apex":27,"apexX":48,"quadPoints":[[-50,-65],[40,-65],[50,15],[-35,65]]},"Q2":{"length":100,"depth":140,"height":35,"apex":30,"apexX":42,"quadPoints":[[0,0],[90,0],[100,92],[20,140]]},"Q3":{"length":120,"depth":110,"height":30,"apex":36,"apexX":62,"quadPoints":[[0,0],[120,12],[82,110],[8,98]]},"Q4":{"length":100,"depth":130,"height":40,"apex":23,"apexX":58,"quadPoints":[[0,0],[100,8],[58,130],[20,105]]},"Q5":{"length":140,"depth":100,"height":30,"apex":44,"apexX":32,"quadPoints":[[0,0],[140,15],[112,100],[30,80]]}};
const FT_STANDARD_PRESETS={"FT-123":{"length":150,"depth":142.65847000000002,"height":20.19457,"apex":0,"ftProfile":"FT-1","ftSet":true,"ftBases":{"FT-1":[[0,0.6180340361143645],[0.5,1],[1,0.6180340361143645],[0.8090170666666666,0],[0.19098299999999996,0]],"FT-2":[[0,0.6394925226263],[0.5650504927871655,1],[1,0.6349983610660294],[0.8461979995497181,0.0920389815600619],[0.2344841647027666,0]],"FT-3":[[0,0.5626399417337279],[0.6082206481941236,1],[1,0.5378645309169667],[0.8589660368929523,0.11717898383519115],[0.4054225769542703,0]]},"ftBaseLink":false,"ftEditorVersion":1,"ftSimpleVersion":1,"ftTopShapes":{},"ftTopCenters":{}},"FT-1":{"length":150,"depth":142.65847000000002,"height":20.19457,"apex":0,"ftProfile":"FT-1","ftSet":false,"ftBases":{"FT-1":[[0,0.6180340361143645],[0.5,1],[1,0.6180340361143645],[0.8090170666666666,0],[0.19098299999999996,0]],"FT-2":[[0,0.6394925226263],[0.5650504927871655,1],[1,0.6349983610660294],[0.8461979995497181,0.0920389815600619],[0.2344841647027666,0]],"FT-3":[[0,0.5626399417337279],[0.6082206481941236,1],[1,0.5378645309169667],[0.8589660368929523,0.11717898383519115],[0.4054225769542703,0]]},"ftBaseLink":false,"ftEditorVersion":1,"ftSimpleVersion":1,"ftTopSize":78.65963999999998,"ftTopShapes":{},"ftTopCenters":{}},"FT-2":{"length":78.08442,"depth":73.79796999999999,"height":9.99722,"apex":0,"ftProfile":"FT-2","ftSet":false,"ftBases":{"FT-1":[[0,0.6180340361143645],[0.5,1],[1,0.6180340361143645],[0.8090170666666666,0],[0.19098299999999996,0]],"FT-2":[[0,0.6394925226263],[0.5650504927871655,1],[1,0.6349983610660294],[0.8461979995497181,0.0920389815600619],[0.2344841647027666,0]],"FT-3":[[0,0.5626399417337279],[0.6082206481941236,1],[1,0.5378645309169667],[0.8589660368929523,0.11717898383519115],[0.4054225769542703,0]]},"ftBaseLink":false,"ftEditorVersion":1,"ftSimpleVersion":1,"ftTopSize":47.92508999999999,"ftTopShapes":{},"ftTopCenters":{}},"FT-3":{"length":47.186790000000016,"depth":39.199349999999995,"height":8.99723,"apex":50.62076284428186,"ftProfile":"FT-3","ftSet":false,"ftBases":{"FT-1":[[0,0.6180340361143645],[0.5,1],[1,0.6180340361143645],[0.8090170666666666,0],[0.19098299999999996,0]],"FT-2":[[0,0.6394925226263],[0.5650504927871655,1],[1,0.6349983610660294],[0.8461979995497181,0.0920389815600619],[0.2344841647027666,0]],"FT-3":[[0,0.5626399417337279],[0.6082206481941236,1],[1,0.5378645309169667],[0.8589660368929523,0.11717898383519115],[0.4054225769542703,0]]},"ftBaseLink":false,"ftEditorVersion":1,"ftSimpleVersion":1,"apexX":79.05604513466588,"ftTopShapes":{},"ftTopCenters":{}}};
const FT_PROFILES={"FT-1":{"vertices":[[0,0.6180340361143645,0],[0.5,1,0],[1,0.6180340361143645,0],[0.8090170666666666,0,0],[0.19098299999999996,0,0],[0.803723,0.60754689153753,1],[0.5755653333333334,0.798156604371265,0.8983182112815475],[0.2793254,0.6099977800126413,0.7662946029551508],[0.4023504666666666,0.2759801082964089,0.8211222125551572],[0.7230478666666666,0.32401686349222725,0.9640457806232071]],"triangles":[{"v":[5,6,7],"region":"top"},{"v":[7,8,9],"region":"top"},{"v":[7,9,5],"region":"top"},{"v":[1,6,5],"region":"edge"},{"v":[1,5,2],"region":"edge"},{"v":[2,5,9],"region":"edge"},{"v":[2,9,3],"region":"edge"},{"v":[3,9,8],"region":"edge"},{"v":[3,8,4],"region":"edge"},{"v":[4,8,7],"region":"edge"},{"v":[4,7,0],"region":"edge"},{"v":[0,7,6],"region":"edge"},{"v":[0,6,1],"region":"edge"}]},"FT-2":{"vertices":[[0,0.6394925226263,0],[0.5650504927871655,1,0],[1,0.6349983610660294,0],[0.8461979995497181,0.0920389815600619,0],[0.2344841647027666,0,0],[0.8592528445495272,0.6277110332438685,0.8688145304394621],[0.6175288232915094,0.8729683214863501,0.5750038510705976],[0.24549289089936255,0.6330647035413035,0.5841073818521549],[0.4963015669451089,0.3334309873293263,0.9227035115762182],[0.7737556352470827,0.39980937145019035,1]],"triangles":[{"v":[5,6,7],"region":"top"},{"v":[7,8,9],"region":"top"},{"v":[7,9,5],"region":"top"},{"v":[1,6,5],"region":"edge"},{"v":[1,5,2],"region":"edge"},{"v":[2,5,9],"region":"edge"},{"v":[2,9,3],"region":"edge"},{"v":[3,9,8],"region":"edge"},{"v":[3,8,4],"region":"edge"},{"v":[4,8,7],"region":"edge"},{"v":[4,7,0],"region":"edge"},{"v":[0,7,6],"region":"edge"},{"v":[0,6,1],"region":"edge"}]},"FT-3":{"vertices":[[0,0.5626399417337279,0],[0.6082206481941236,1,0],[1,0.5378645309169667,0],[0.8589660368929523,0.11717898383519115,0],[0.4054225769542703,0,0],[0.7905604513466589,0.5062076284428186,1]],"triangles":[{"v":[1,5,2],"region":"edge"},{"v":[2,5,3],"region":"edge"},{"v":[3,5,4],"region":"edge"},{"v":[4,5,0],"region":"top"},{"v":[0,5,1],"region":"edge"}]}};
const FT_COMPONENTS=[{"name":"FT-1","size":[150,142.65847000000002,20.19457],"center":[-72,-45]},{"name":"FT-2","size":[78.08442,73.79796999999999,9.99722],"center":[53,45]},{"name":"FT-3","size":[47.186790000000016,39.199349999999995,8.99723],"center":[130,100]}];
const FT_GROUP_SIZE=[150,142.65847000000002,20.19457];
const TO_STANDARD_PRESETS={"TO-12":{"length":45,"depth":38.971140000000005,"height":8,"apex":0,"toProfile":"TO-1","toSet":true},"TO-1":{"length":45,"depth":38.971140000000005,"height":8,"apex":0,"toProfile":"TO-1","toSet":false},"TO-2":{"length":45,"depth":25.98076,"height":8,"apex":0,"toProfile":"TO-2","toSet":false}};
const TO_PROFILES={"TO-1":{"vertices":[[0.5,1,0],[1,0,0],[0.5,0.3333333333333333,0],[0,0,0],[0.5,0.29153727604581237,1]],"triangles":[[0,3,4],[3,2,4],[2,1,4],[1,0,4]]},"TO-2":{"vertices":[[0.5,0,0],[0,0.5,0],[0.5,1,0],[1,0.5,0],[0.5,0.9373059140687185,1]],"triangles":[[0,4,1],[1,4,2],[2,4,3],[3,4,0]]}};
const $=s=>document.querySelector(s);
let selectedFace=0;let taSplitRegion='base';let snRegion='top';
const defaults={length:100,depth:80,height:35,apex:50,color:'#008ff0',equilateralBase:false,thickness:1.8,radius:1.0};
let state={...defaults},yaw=-0.48,pitch=0.62,zoom=1,saved=[];
const key='matter-triangle-designs-v1';
try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))saved=data.filter(x=>x&&typeof x.name==='string'&&x.params&&['length','depth','height','apex','color'].every(k=>k==='color'?/^#[0-9a-f]{6}$/i.test(x.params[k]):Number.isFinite(x.params[k])))}catch{}
const ranges=[['length','底边长度',30,200,.01,'cm'],['depth','底面高（进深）',20,180,.01,'cm'],['height','锥高',10,100,.01,'cm'],['apex','顶点前后位置',10,90,.01,'%']];
$('#shapeList').innerHTML='<button class="shape selected" aria-pressed="true"><svg viewBox="0 0 80 65"><path d="M10 44L40 7 72 45 31 59Z" fill="#d0d8c2" stroke="#5e7052"/><path d="M40 7L31 59 72 45Z" fill="#a8b899" stroke="#5e7052"/><path d="M10 44L31 59" stroke="#5e7052"/></svg>三角锥</button>';
$('.shapes .sectionTitle span').textContent='1 款';$('#currentShape').textContent='三角锥';
$('#controls').innerHTML=ranges.map(([k,label,min,max,step,unit])=>`<div class="control"><label for="${k}">${label}<span class="numberWrap"><input aria-label="${label}数值" id="${k}Number" type="number" min="${min}" max="${max}" step="${step}" value="${state[k]}">${unit}</span></label><input id="${k}" type="range" min="${min}" max="${max}" step="${step}" value="${state[k]}"></div>`).join('');
const standardPalette=[["白","RAL 9016","#f1f0ea","White"],["天蓝EU","B3 · RAL 5015","#008ff0","Sky Blue"],["蒂芙尼蓝","Tiffany Blue","#81d8d0","Tiffany Blue"],["原木色","原木光面","#e5d8bd","Natural Birch"],["果绿","C2 · RAL 6037","#008f39","Apple Green"],["柠檬黄","RAL 1023","#f0ca00","Lemon Yellow"],["纯橙","RAL 2009","#de5307","Pure Orange"],["大红","RAL 3020","#c1121c","Bright Red"],["信号紫","RAL 4008","#844c82","Signal Violet"],["黑","RAL 9005","#141414","Black"],["灰色","RAL 7001","#8a9597","Grey"],["荧光粉","F0 · P 806C","#ff3eb5","Pink"]];const colors=standardPalette.map(c=>c[2]);
$('#swatches').innerHTML=standardPalette.map(([name,code,color,english])=>`<button class="swatch standardSwatch" data-color="${color}" title="${name} / ${english} · ${code}" aria-label="${name} ${english} ${code}" style="--chip:${color}"><i></i><span>${name}<small class="colorEnglish">${english}</small></span></button>`).join('');

function toast(text){$('#toast').textContent=text;$('#toast').style.display='block';clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#toast').style.display='none',2800)}
function sync(){ftEnsureSimpleState();syncQuadDimensions();syncARSlope();syncEquilateralBase();state.thickness??=1.8;state.radius=standardEdgeRadius(state);ensureFaces();ranges.forEach(([k])=>{$('#'+k).value=state[k];$('#'+k+'Number').value=Number(state[k].toFixed(2))});$('#color').value=state.color;$('#hex').textContent=state.color.toUpperCase();document.querySelectorAll('.swatch').forEach(b=>{b.classList.toggle('selected',b.dataset.color===state.color);b.setAttribute('aria-pressed',b.dataset.color===state.color)});$('#dimensions').textContent=formatModelSize(state);$('#count').textContent=selectionCount();syncMaterials();syncColorScheme();draw()}
ranges.forEach(([k,,min,max])=>{[$('#'+k),$('#'+k+'Number')].forEach(el=>{el.addEventListener('input',()=>{if(el.value==='')return;const n=Number(el.value);if(!Number.isFinite(n))return;const field=$('#'+k);const next=Math.min(Number(field.max),Math.max(Number(field.min),n));if(isFreeQuad()&&k==='length'){const b=quadBounds(state.quadPoints);state.depth=b.depth*next/b.width}state[k]=next;if(el.type==='range'||isFreeQuad()||isFT())sync();else{$('#'+k).value=state[k];draw()}});el.addEventListener('change',sync)})});
function targetFaces(){return selectedFace===0?[1,2,3]:[selectedFace]}
function applyMaterial(patch){if(isTO()&&state.toSet)selectedFace=0;ensureFaces();if(isRegionalPoly()&&state.snMode==='two-tone'&&patch.color){state.snColors??=regionalDefaults();state.snColors[snRegion]=patch.color;state.color=patch.color;sync();return}if(isTA()&&faceIds().every(id=>state.faces[id]?.pattern==='ta-original')&&patch.color){state.taSplitColors??={base:'#121212',tip:'#f5f5f5'};state.taSplitColors[taSplitRegion]=patch.color;state.color=patch.color;sync();return}targetFaces().forEach(i=>{state.faces[i]={...state.faces[i],...patch};if(patch.color){delete state.faces[i].pattern;delete state.faces[i].splitSlope}});if(patch.color)state.color=patch.color;sync()}
document.querySelectorAll('.swatch').forEach(b=>b.onclick=()=>{const color=b.dataset.color;const wood=color==='#e5d8bd';applyMaterial({color,wood,...(wood||color==='#f1f0ea'?{finish:'smooth'}:{})})});
$('#color').oninput=e=>applyMaterial({color:e.target.value,wood:false});$('#reset').onclick=()=>{const name=setupPresetModels.selection||'A1h';Object.assign(state,TRI_STANDARD_PRESETS[name]);state.equilateralBase=false;sync();toast('已恢复 '+name+' 标准尺寸')};
const canvas=$('#canvas'),gl=canvas.getContext('webgl',{antialias:true,alpha:false}),ctx=null;let w=600,h=440;
function mesh(){if(aePairEnabled())return aeSetCorners(state);if(isTO()&&state.toSet)return toSetCorners(state);const l=state.length,d=state.depth,h=state.height;return [[-l/2,-d/2,0],[l/2,-d/2,0],[0,d/2,0],[0,-d/2+d*state.apex/100,h]]}
function project(p){const [x,y,z]=p;const a=x*Math.cos(yaw)-y*Math.sin(yaw),b=x*Math.sin(yaw)+y*Math.cos(yaw);const sc=Math.min(w/255,h/205)*zoom;return [w/2+a*sc,h*.57+(b*Math.sin(pitch)-z*Math.cos(pitch))*sc,b*Math.cos(pitch)+z*Math.sin(pitch)]}
function polygon(points,fill,stroke){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function shade(hex,f){return '#'+hex.slice(1).match(/../g).map(v=>Math.min(255,Math.round(parseInt(v,16)*f)).toString(16).padStart(2,'0')).join('')}
function draw(){syncQuickSelection();syncEquilateralBase();syncApexCenter();state.radius=standardEdgeRadius(state);renderGL();syncRotationSliders();syncPresetModels();renderQuadEditor();renderFTEditor()}

new ResizeObserver(()=>{const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;const dpr=devicePixelRatio||1;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);if(gl)gl.viewport(0,0,canvas.width,canvas.height);draw()}).observe(canvas);
let drag;canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'};canvas.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag.x)*.01;pitch=Math.max(-1.3,Math.min(1.55,pitch+(e.clientY-drag.y)*.008));drag={x:e.clientX,y:e.clientY};document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('selected'));draw()};function stop(){drag=null;canvas.style.cursor='grab'}canvas.onpointerup=stop;canvas.onpointercancel=stop;canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.45,Math.min(1,zoom*Math.exp(-e.deltaY*.001)));draw()};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('selected',x===b));zoom=1;if(b.dataset.view==='top'){yaw=0;pitch=Math.PI/2}else if(b.dataset.view==='front'){yaw=0;pitch=0}else{const view=defaultPerspective();yaw=view.yaw;pitch=view.pitch}draw()});$('#resetView').onclick=()=>document.querySelector('[data-view="perspective"]').click();
function persist(next){try{localStorage.setItem(key,JSON.stringify(next));saved=next;$('#count').textContent=selectionCount();return true}catch{toast('浏览器存储不可用，请导出方案文件');return false}}
$('#save').onclick=()=>{ensureFaces();const amount=Number($('#addQuantity').value);if(!Number.isInteger(amount)||amount<1||amount>99){toast('数量请输入 1–99');return}const params=JSON.parse(JSON.stringify(state));const fingerprint=selectionKey(params);const existing=saved.findIndex(item=>item.kind==='selection'&&selectionKey(item.params)===fingerprint);let next=saved.slice();if(existing>=0){next[existing]={...next[existing],quantity:Math.max(1,next[existing].quantity||1)+amount}}else{const modelName=state.presetName||('自定义'+shapeName(state));next.push({id:crypto.randomUUID(),name:modelName+' · '+materialSummary(params),kind:'selection',quantity:amount,sourceModel:setupPresetModels.selection,shape:shapeName(state),params,createdAt:new Date().toISOString()})}if(persist(next)){toast('已加入我的选择 · '+amount+(piecesPerUnit(params)>1?' 组':' 件'));$('#addQuantity').value=1}};
function renderSaved(){selectionDialog.openList()}

$('#library').onclick=()=>{renderSaved();$('#saved').showModal()};$('#close').onclick=()=>$('#saved').close();$('#export').onclick=()=>{const data={version:1,name:$('#name').value.trim()||'三角锥方案',shape:'triangular-pyramid',units:'cm',parameters:{...state,faces:state.faces.map(f=>({...f,standardColor:standardPalette.find(c=>c[2]===f.color)?.slice(0,2)||null,englishColorName:standardPalette.find(c=>c[2]===f.color)?.[3]||null}))},geometry:getShell(),construction:{bottom:'open',thicknessCm:state.thickness,edgeRadiusCm:standardEdgeRadius(state),edgeStyle:'uniform-relative-roundover',edgeToBaseRatio:0.0095,method:'rounded hollow preview mesh'},note:'造型与配色沟通方案；生产前需确认结构与安装。'};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='matter-triangle-design.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('已导出参数与三维顶点文件')};
setupMaterials();setupShellView();setupGL();setupLayout();setupRotationControls();setupPresetModels();setupEquilateralBase();setupApexCenter();setupQuickSelection();sync();setupBilingualLabels();setupGeometrySelection();
function ensureFaces(){if(state.color==='#68d2df')state.color='#81d8d0';if(Array.isArray(state.faces))state.faces.forEach(f=>{if(f.color==='#68d2df')f.color='#81d8d0'});if(state.color==='#299bd0')state.color='#008ff0';if(Array.isArray(state.faces))state.faces.forEach(f=>{if(f.color==='#299bd0')f.color='#008ff0'});if(state.color==='#45b5e3')state.color='#008ff0';if(Array.isArray(state.faces))state.faces.forEach(f=>{if(f.color==='#45b5e3')f.color='#008ff0'});if(state.color==='#2271b3')state.color='#008ff0';if(Array.isArray(state.faces))state.faces.forEach(f=>{if(f.color==='#2271b3')f.color='#008ff0'});if(Array.isArray(state.faces))state.faces.forEach(f=>{if(f.wood){f.color='#e5d8bd'}});if(state.faces?.[selectedFace]?.wood)state.color='#e5d8bd';if(!Array.isArray(state.faces))state.faces=[];while(state.faces.length<faceCount()+1)state.faces.push({...state.faces[1]||{color:state.color,finish:'sand',wood:false}});if(selectedFace>faceCount())selectedFace=0;}
function setupMaterials(){const box=document.createElement('div');box.id='materials';box.innerHTML='<div class="scopeHeading">配色与表面 <span id="scopeLabel">全部外侧面</span></div><div id="faceButtons" class="materialButtons"></div><div class="finishRow"><span>表面</span><button id="sand">常规砂（80目）</button><button id="fineSand">细砂（120目）</button><button id="smooth">光面</button></div><div id="mixedHint" aria-live="polite"></div>';document.querySelector('.colorHead').before(box);document.querySelector('.finish').remove();['全部面','A 面','B 面','C 面'].forEach((name,i)=>{const button=document.createElement('button');button.textContent=name;button.dataset.face=i;button.onclick=()=>{selectedFace=i;ensureFaces();state.color=state.faces[i||1].color;sync()};$('#faceButtons').append(button)});['smooth','sand','fineSand'].forEach(t=>$('#'+t).onclick=()=>applyMaterial({finish:t}));}
function syncMaterials(){if(!$('#faceButtons'))return;const ids=targetFaces(),ref=state.faces[ids[0]];const mixed=ids.some(i=>state.faces[i].color!==ref.color||state.faces[i].finish!==ref.finish);document.querySelectorAll('[data-face]').forEach(b=>{const active=Number(b.dataset.face)===selectedFace;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});['smooth','sand','fineSand'].forEach(t=>{const active=ids.every(i=>state.faces[i].finish===t);$('#'+t).classList.toggle('selected',active);$('#'+t).setAttribute('aria-pressed',active)});$('#scopeLabel').textContent=selectedFace===0?'全部外侧面':String.fromCharCode(64+selectedFace)+' 面';$('#mixedHint').textContent=mixed?'当前各面设置不同；选色或表面效果将统一应用。':'';if(mixed)document.querySelectorAll('.swatch').forEach(b=>b.classList.remove('selected'));}

function paintMaterial(p,m,id){if(!m)return;ctx.save();ctx.beginPath();p.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.clip();const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;if(m.wood){ctx.strokeStyle='#76502b35';ctx.lineWidth=.8;for(let j=0;j<h;j+=5){ctx.beginPath();for(let k=0;k<w;k+=4){const yy=y+j+Math.sin(k*.025+j*.05)*3;k?ctx.lineTo(x+k,yy):ctx.moveTo(x+k,yy)}ctx.stroke()}}else if(m.finish==='sand'||m.finish==='fineSand'){let seed=id+42;for(let j=0;j<Math.min(7000,w*h/8);j++){seed=(seed*1664525+1013904223)>>>0;const a=seed/4294967296;seed=(seed*1664525+1013904223)>>>0;ctx.fillStyle=j%2?'#ffffff24':'#18261528';ctx.fillRect(x+a*w,y+seed/4294967296*h,1,1)}}else{const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#ffffff60');g.addColorStop(.45,'#ffffff08');g.addColorStop(1,'#ffffff20');ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}ctx.restore();}

function setupShellView(){const hint=document.createElement('p');hint.className='muted';hint.textContent='底部敞开 · 平整板面 · 固定柔和收边。默认板厚 18 mm；当前为外观预览。';document.querySelector('.shapes').append(hint);}
// Soften the long TA tip in the on-screen previews only. Never change the
// nominal preset, saved construction radius, or exported mesh.
function previewShell() {
  if (!isTA()) return getShell();
  const visualRadius = Math.min(state.depth*.0095, state.length*.025, state.height*.04);
  if (visualRadius <= standardEdgeRadius(state)) return getShell();
  const shell = buildSingleShell(visualRadius);
  if (previewShell.source === shell) return previewShell.data;
  // The long taper loses more depth than width when rounded. Fit the visible
  // envelope to the three requested dimensions and adjust lighting normals.
  const low = [Infinity,Infinity,Infinity], high = [-Infinity,-Infinity,-Infinity];
  for (const v of shell.vertices) for (let i=0; i<3; i++) {
    low[i] = Math.min(low[i],v[i]);
    high[i] = Math.max(high[i],v[i]);
  }
  const dims = [state.length,state.depth,state.height];
  const scale = dims.map((size,i) => size/(high[i]-low[i]));
  if (!scale.every(Number.isFinite)) return getShell();
  const vertices = shell.vertices.map(v=>v.map((x,i)=>(x-low[i])*scale[i]-(i===2?0:dims[i]/2)));
  const normals = shell.normals.map(n=>{
    const v=n.map((x,i)=>x/scale[i]), l=Math.hypot(...v)||1;
    return v.map(x=>x/l);
  });
  previewShell.source = shell;
  return previewShell.data = {vertices,normals,faces:shell.faces};
}
function buildSingleShell(radius=standardEdgeRadius(state)){if(isTO())return buildTOShell();if(isRegionalPoly())return buildSourceShell();const cacheKey=[state.shape,JSON.stringify(state.quadPoints),state.apexX,state.baseTipX,state.mirrorY,state.length,state.depth,state.height,state.apex,state.thickness,radius].join(',');if(buildSingleShell.key===cacheKey)return buildSingleShell.data;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
const corners=singleMesh(),center=isFreeQuad()?[0,1,2].map(k=>corners.reduce((sum,p)=>sum+p[k],0)/corners.length):isSJ()?[0,1,2].map(k=>corners.reduce((sum,p)=>sum+p[k],0)/4):isSquare()?[0,0,state.height/4]:[0,-state.depth/6,state.height/4],all=(isSquare()||isFreeQuad())?[[0,3,2,1],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]:[[0,2,1],[0,1,3],[1,2,3],[2,0,3]];
const planes=all.map(f=>{let n=unit(cross(sub(corners[f[1]],corners[f[0]]),sub(corners[f[2]],corners[f[0]])));let d=dot(n,corners[f[0]]);if(dot(n,center)>d){n=n.map(v=>-v);d=-d}return {n,d}});
const thick=state.thickness||1.8;
function value(p,inner){const vals=planes.map((q,i)=>dot(q.n,p)-q.d+(inner&&i!==0?thick:0));const max=Math.max(...vals);return max+radius*Math.log(vals.reduce((s,v)=>s+Math.exp((v-max)/radius),0))}
function surface(target,inner){const dir=sub(target,center);let lo=0,hi=1.2;for(let k=0;k<22;k++){const mid=(lo+hi)/2;const p=center.map((v,i)=>v+dir[i]*mid);if(value(p,inner)>0)hi=mid;else lo=mid}return center.map((v,i)=>v+dir[i]*(lo+hi)/2)}
const vertices=[],faces=[];function face(v,id,inner=false,rim=false){const a=vertices[v[0]],b=vertices[v[1]],c=vertices[v[2]];let normal=unit(cross(sub(b,a),sub(c,a)));if(inner)normal=normal.map(x=>-x);faces.push({v,id,inner,rim,normal})}
const N=isFreeQuad()?40:64;for(let id=1;id<=faceCount();id++){const ids=all[id],maps=[new Map(),new Map()];for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){const weights=[N-i-j,i,j].map(t=>(1-Math.cos(Math.PI*t/N))/2);const total=weights.reduce((a,b)=>a+b,0);const p=[0,1,2].map(k=>ids.reduce((v,id,t)=>v+corners[id][k]*weights[t]/total,0));for(let inner=0;inner<2;inner++){maps[inner].set(i+','+j,vertices.length);vertices.push(surface(p,inner))}}
for(let i=0;i<N;i++)for(let j=0;j<N-i;j++)for(let inner=0;inner<2;inner++){const m=maps[inner],a=m.get(i+','+j),b=m.get((i+1)+','+j),c=m.get(i+','+(j+1));face(inner?[a,c,b]:[a,b,c],id,!!inner);if(i+j<N-1){const d=m.get((i+1)+','+(j+1));face(inner?[b,c,d]:[b,d,c],id,!!inner)}}
// The j=0 domain edge is the open mouth. Bridge only the board end, never cap it.
for(let i=0;i<N;i++){const a=maps[0].get(i+',0'),b=maps[0].get((i+1)+',0'),c=maps[1].get(i+',0'),d=maps[1].get((i+1)+',0');face([a,c,b],id,false,true);face([b,c,d],id,false,true)}}
buildSingleShell.key=cacheKey;buildSingleShell.data={vertices,faces,normals:vertices.map((p,index)=>{const inner=index%2===1;const vals=planes.map((q,i)=>dot(q.n,p)-q.d+(inner&&i!==0?thick:0));const max=Math.max(...vals);const weights=vals.map(v=>Math.exp((v-max)/radius));return unit([0,1,2].map(k=>planes.reduce((a,q,i)=>a+q.n[k]*weights[i],0))).map(v=>inner?-v:v)})};return buildSingleShell.data;}

function setupGL(){initializeShellGL(gl,renderGL)}
function initializeShellGL(gl,renderGL){if(!gl){toast('当前浏览器不支持三维渲染');return}function shader(type,source){const q=gl.createShader(type);gl.shaderSource(q,source);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));return q}const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec3 position;attribute vec3 normal;attribute vec3 color;attribute float material;varying vec3 n;varying vec3 col;varying vec3 p;varying float mat;uniform vec4 view;uniform vec2 size;uniform vec3 pivot;uniform vec2 stageOffset;uniform float ftView;void main(){vec3 local=position-pivot;float cy=cos(view.x),sy=sin(view.x),cp=cos(view.y),sp=sin(view.y);float a=local.x*cy-local.y*sy;float b=local.x*sy+local.y*cy;float sc=min(size.x/215.,size.y/165.)*view.z;gl_Position=vec4(a*sc*2./size.x+stageOffset.x,(mix(-b,b,ftView)*sp+local.z*cp)*sc*2./size.y+stageOffset.y,-(mix(b,-b,ftView)*cp+local.z*sp)/400.,1.);n=normal;col=color;p=position;mat=material;}'));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,'precision highp float;varying vec3 n;varying vec3 col;varying vec3 p;varying float mat;uniform float squareShape;uniform float riShape;uniform float freeQuadShape;uniform float toShape;uniform vec3 quadViewDirection;uniform vec3 quadRidgeBase[4];uniform vec3 quadRidgeApex;uniform float quadRidgeWidth;uniform vec2 baseSize;uniform float patternSlope;uniform vec3 basePatternColor;uniform vec3 tipPatternColor;float noise(vec3 x){return fract(sin(dot(x,vec3(12.9898,78.233,37.719)))*43758.5453);}float ridgeDistance(vec3 q,vec3 a,vec3 b){vec3 e=b-a;float t=clamp(dot(q-a,e)/max(dot(e,e),.00001),0.,1.);return length(q-a-e*t);}void main(){vec3 nn=normalize(n);float diff=max(dot(nn,normalize(vec3(-.4,-.6,1.))),0.);float squareDiff=max(dot(nn,normalize(vec3(-.8,-.6,.45))),0.);float shade=mix(.80+.20*diff,.60+.40*squareDiff,squareShape);float riDiffuse=max(dot(nn,normalize(vec3(-.45,-.9,.22))),0.);shade=mix(shade,.58+.42*riDiffuse,riShape);shade=mix(shade,.89+.12*dot(nn,normalize(vec3(-.99,.14,.45)))+.035*max(dot(nn,normalize(vec3(.4,-.5,.8))),0.),freeQuadShape);shade=mix(shade,.77+.135*dot(nn,normalize(vec3(-.95,-.3,.42)))+.02*dot(nn,normalize(vec3(.7,.35,.8))),toShape);vec3 base=col;float surfaceMat=mat;if(mat>2.5){surfaceMat=mat-3.;float px=p.x/baseSize.x+.5;float py=p.y/baseSize.y+.5;base=py>(.62+patternSlope*(px-.5))?tipPatternColor:basePatternColor;}if(surfaceMat>1.5){float grain=sin(p.x*2.+sin(p.y*.14)*2.+sin(p.x*.08+p.y*.11)*3.);base*=.99+.012*grain;shade=mix(.90+.10*diff,.91+.09*dot(nn,normalize(vec3(-.99,.14,.45)))+.025*max(dot(nn,normalize(vec3(.4,-.5,.8))),0.),freeQuadShape);}else if(surfaceMat>.5){base*=surfaceMat<.9?(.985+.03*noise(p*52.5)):(.97+.06*noise(p*35.));}float sheen=(surfaceMat<.5||surfaceMat>1.5)?pow(max(dot(nn,normalize(vec3(-.25,-.4,1.))),0.),40.)*.12:0.;if(freeQuadShape>.5&&(surfaceMat<.5||surfaceMat>1.5)){vec3 keyHalf=normalize(quadViewDirection+normalize(vec3(-.99,.14,.45)));vec3 fillHalf=normalize(quadViewDirection+normalize(vec3(.4,-.5,.8)));sheen=.06*pow(max(dot(nn,keyHalf),0.),96.)+.025*pow(max(dot(nn,fillHalf),0.),64.);}if(toShape>.5){float luminance=dot(base,vec3(.2126,.7152,.0722));base=mix(base,vec3(luminance),.12);shade=.77+.135*dot(nn,normalize(vec3(-.95,-.3,.42)))+.02*dot(nn,normalize(vec3(.7,.35,.8)));sheen*=.12;}vec3 finalColor=base*shade+sheen;gl_FragColor=vec4(finalColor,1.);}'));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));renderGL.program=program;renderGL.buffer=gl.createBuffer();}
function renderGL(){paintShellGL(gl,renderGL)}
function paintShellGL(gl,renderGL,preview){if(!gl||!renderGL.program)return;const m=preview?.shell||previewShell(),data=[];if(!preview?.shell)for(const f of m.faces){const mat=state.faces?.[f.id]||{color:state.color,finish:'sand'};const hex=f.inner?'#e5d8bd':f.rim?'#deceb0':isRegionalPoly()&&state.snMode==='two-tone'?(state.snColors?.[f.snRegion]||regionalDefaults()[f.snRegion]):mat.color;const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255);let type=f.inner||f.rim||mat.wood?2:mat.finish==='sand'?1:mat.finish==='fineSand'?.75:0;if(!f.inner&&!f.rim&&mat.pattern==='ta-original'&&isTA())type+=3;for(const i of f.v)data.push(...m.vertices[i],...m.normals[i],...rgb,type)}gl.clearColor(0.9333333,0.9372549,0.9058824,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);const pr=renderGL.program;gl.useProgram(pr);gl.uniform1f(gl.getUniformLocation(pr,'toShape'),isTO()?1.:0.);gl.uniform1f(gl.getUniformLocation(pr,'freeQuadShape'),isFreeQuad()?1.:0.);gl.uniform1f(gl.getUniformLocation(pr,'ftView'),(isFT()||isTO())?1.:0.);gl.uniform1f(gl.getUniformLocation(pr,'squareShape'),(isSquare()||isFreeQuad()||isTA()||isSJ()||isRegionalPoly())?1.:0.);gl.uniform1f(gl.getUniformLocation(pr,'riShape'),isRI()?1.:0.);gl.uniform2f(gl.getUniformLocation(pr,'baseSize'),state.length,state.depth);const splitRGB=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255);gl.uniform3f(gl.getUniformLocation(pr,'basePatternColor'),...splitRGB(state.taSplitColors?.base||'#121212'));gl.uniform3f(gl.getUniformLocation(pr,'tipPatternColor'),...splitRGB(state.taSplitColors?.tip||'#f5f5f5'));gl.uniform1f(gl.getUniformLocation(pr,'patternSlope'),state.faces.find(f=>f.pattern==='ta-original')?.splitSlope??.23);gl.bindBuffer(gl.ARRAY_BUFFER,renderGL.buffer);if(!preview?.shell){gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);renderGL.count=data.length/10;if(preview)preview.shell=m;}for(const [name,n,offset] of [['position',3,0],['normal',3,3],['color',3,6],['material',1,9]]){const loc=gl.getAttribLocation(pr,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,40,offset*4)}const bounds=getRotationBounds(m);const stage=preview||getUnobstructedStage();const scale=getSafePreviewScale(bounds,stage);if(isFreeQuad()){gl.uniform3f(gl.getUniformLocation(pr,'quadViewDirection'),Math.sin(yaw)*Math.cos(pitch),Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch));const raw=singleMesh();gl.uniform3fv(gl.getUniformLocation(pr,'quadRidgeBase[0]'),new Float32Array(raw.slice(0,4).flat()));gl.uniform3f(gl.getUniformLocation(pr,'quadRidgeApex'),...raw[4]);gl.uniform1f(gl.getUniformLocation(pr,'quadRidgeWidth'),Math.max(state.radius*.9,.8/Math.max(scale*Math.min(zoom,1),.01)))}gl.uniform2f(gl.getUniformLocation(pr,'stageOffset'),stage.offsetX,stage.offsetY);const fit=scale/Math.min(w/215,h/165);gl.uniform3f(gl.getUniformLocation(pr,'pivot'),...bounds.center);gl.uniform4f(gl.getUniformLocation(pr,'view'),yaw,pitch,Math.min(zoom,1)*fit,0);gl.uniform2f(gl.getUniformLocation(pr,'size'),w,h);gl.drawArrays(gl.TRIANGLES,0,renderGL.count);}

function setupLayout(){const settings=$('.settings');const title=settings.querySelector('.sectionTitle');title.innerHTML='三角锥定制 <span>TRIANGLE</span>';const dimensions=$('#controls');const heading=dimensions.previousElementSibling;heading.firstChild.textContent='尺寸 · cm';const footer=document.createElement('div');footer.className='saveBar';const field=document.createElement('div');field.className='saveName';field.append($('.nameLabel'),$('#name'));footer.append(field,$('#save'),$('#export'));settings.append(footer);$('.storageHint').remove();const advanced=document.createElement('details');advanced.className='customDetails';const summary=document.createElement('summary');summary.textContent='自定义颜色';advanced.append(summary,$('.customColor'));$('.colorHead').parentNode.insertBefore(advanced,footer);$('.colorHead').firstChild.textContent='标准色卡';const note=$('#swatches').nextElementSibling;note.className='paletteNote';note.textContent='色块为近似预览，实物以标准色卡为准。';const status=document.createElement('div');status.className='workbenchTitle';status.innerHTML='<strong>三角锥 · 定制工作台</strong><span>先统一配色与表面，再按需微调单面</span>';$('.workspace').before(status);const dock=document.createElement('div');dock.className='dimensionDock';const dockHeading=$('#controls').previousElementSibling;dock.append(dockHeading,$('#controls'));$('.viewer').append(dock);}

function rotateView(direction,amount=Math.PI/12){if(direction==='left')yaw-=amount;if(direction==='right')yaw+=amount;if(direction==='up')pitch=Math.min(Math.PI/2,pitch+amount);if(direction==='down')pitch=Math.max(-Math.PI/2,pitch-amount);document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('selected'));draw();}
function setupRotationControls(){const panel=document.createElement('div');panel.className='rotationControl rotationSliders';panel.setAttribute('role','group');panel.setAttribute('aria-label','旋转视角控制');panel.innerHTML='<div class="rotationSliderHeading"><span>旋转视角</span><button type="button" id="rotationReset">复位</button></div><label for="yawSlider">左右旋转 <output id="yawValue"></output></label><input id="yawSlider" type="range" min="-180" max="180" step="1" aria-label="左右旋转角度"><div class="rotationEnds"><span>−180°</span><span>180°</span></div><label for="pitchSlider">上下翻转 <output id="pitchValue"></output></label><input id="pitchSlider" type="range" min="-90" max="90" step="1" aria-label="上下翻转角度"><div class="rotationEnds"><span>底部 −90°</span><span>90° 顶部</span></div>';$('.viewer').append(panel);$('#yawSlider').oninput=e=>{yaw=Number(e.target.value)*Math.PI/180;clearPreset();draw()};$('#pitchSlider').oninput=e=>{pitch=Number(e.target.value)*Math.PI/180;clearPreset();draw()};$('#rotationReset').onclick=()=>$('#resetView').click();syncRotationSliders();}
function clearPreset(){document.querySelectorAll('[data-view]').forEach(b=>b.classList.remove('selected'));}
function syncRotationSliders(){if(!$('#yawSlider'))return;const horizontal=Math.round(((yaw*180/Math.PI+180)%360+360)%360-180);const vertical=Math.round(pitch*180/Math.PI);$('#yawSlider').value=horizontal;$('#pitchSlider').value=vertical;$('#yawValue').textContent=horizontal+'°';$('#pitchValue').textContent=vertical+'°';}

function getRotationBounds(model){if(isSJ()&&!sjPairEnabled()){const center=[0,0,state.height/2];const radius=Math.max(...singleMesh().map(p=>Math.hypot(p[0],p[1],p[2]-state.height/2)));return {center,radius:Math.max(radius,.001)}}if(getRotationBounds.model===model)return getRotationBounds.result;const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];for(const p of model.vertices)for(let i=0;i<3;i++){low[i]=Math.min(low[i],p[i]);high[i]=Math.max(high[i],p[i])}const center=low.map((x,i)=>(x+high[i])/2);let radius=0;for(const p of model.vertices)radius=Math.max(radius,Math.hypot(...p.map((x,i)=>x-center[i])));getRotationBounds.model=model;return getRotationBounds.result={center,radius:Math.max(radius,.001)};}

function setupPresetModels(){const sidebar=document.createElement('div');sidebar.className='previewSidebar';$('.viewer').append(sidebar);sidebar.append($('.rotationControl'));const viewSection=document.createElement('div');viewSection.className='sidebarViews';const label=document.createElement('div');label.className='sidebarHeading';label.textContent='默认视角';viewSection.append(label,$('.viewTools'));sidebar.append(viewSection);const presets=document.createElement('div');presets.className='presetPanel';presets.innerHTML='<div class="sidebarHeading">常用型号</div><div id="presetButtons"></div><p id="presetStatus" aria-live="polite"></p><button id="recordPreset" type="button" disabled>将当前尺寸录入此型号</button>';
sidebar.append(presets);const badge=document.createElement('div');badge.id='modelDimensionBadge';badge.setAttribute('aria-live','polite');$('.viewer').append(badge);setupPresetModels.selection=null;setupPresetModels.catalog={};try{const records=JSON.parse(localStorage.getItem('matter-tri-standard-sizes-v1')||'{}');for(const [name,p] of Object.entries(records)){if(/^A[1-7]$/.test(name)&&['length','depth','height','apex'].every(k=>Number.isFinite(p[k]))&&p.length>=30&&p.length<=200&&p.depth>=20&&p.depth<=160&&p.height>=10&&p.height<=100&&p.apex>=0&&p.apex<=100)setupPresetModels.catalog[name]=p}}catch{};
setupPresetModels.catalog=JSON.parse(JSON.stringify(TRI_STANDARD_PRESETS));setupPresetModels.selection='A1h';Object.assign(state,TRI_STANDARD_PRESETS.A1h);state.presetName='A1h';for(const [name,p] of Object.entries(TRI_STANDARD_PRESETS)){const b=document.createElement('button');b.type='button';b.dataset.preset=name;b.textContent=name;b.title=name+' · '+(name.endsWith('h')?'高款':'低款')+' · '+formatModelSize(p);b.onclick=()=>{setupPresetModels.selection=name;state.equilateralBase=false;for(const k of ['length','depth','height','apex'])state[k]=p[k];state.presetName=name;sync()};$('#presetButtons').append(b)}$('#recordPreset').hidden=true;}

function syncPresetModels(){if(!$('#presetButtons'))return;const name=setupPresetModels.selection,p=name&&setupPresetModels.catalog[name];const match=p&&['length','depth','height','apex'].every(k=>Math.abs(p[k]-state[k])<.001);document.querySelectorAll('[data-preset]').forEach(b=>{const active=b.dataset.preset===name;b.classList.toggle('selected',active);b.classList.toggle('unconfigured',!setupPresetModels.catalog[b.dataset.preset]);b.setAttribute('aria-pressed',active)});$('#recordPreset').disabled=!name;$('#recordPreset').textContent=p?'更新此型号尺寸':'将当前尺寸录入此型号';$('#presetStatus').textContent=!name?'选择型号载入标准尺寸。':!p?name+' 尺寸不可用':match?name+' · '+(name.endsWith('h')?'高款':'低款')+' · 默认尺寸':name+' · 已自定义，点击型号可还原';const size=[state.length,state.depth,state.height].map(v=>Number(v.toFixed(2))).join(' × ')+' cm';renderDimensionSummary(match?name:name&&p?name+' · 自定义':'自定义预览');$('#modelDimensionBadge').title='底边长度 × 底面进深 × 锥高；底面取自 SketchUp 原型号，高低款高度按指定值设置，显示四舍五入到 0.01 cm';if(match)state.presetName=name;else delete state.presetName;}

function formatModelSize(p){return [p.length,p.depth,p.height].map(v=>Number(v.toFixed(2))).join(' × ')+' cm';}

function setupEquilateralBase(){const button=document.createElement('button');button.type='button';button.id='equilateralBase';button.title='正三角形：底面高 = 底边长度 × √3 / 2。锁定后自动联动。';button.onclick=()=>{state.equilateralBase=!state.equilateralBase;sync()};const control=$('#length').closest('.control');control.classList.add('baseLengthControl');control.append(button);$('#depthNumber').title='底边到对面顶点的垂直距离，并非三角形的另一条边长';syncEquilateralBase();}
function syncEquilateralBase(){if(!$('#equilateralBase'))return;state.equilateralBase??=false;if(state.equilateralBase){state.depth=state.length*Math.sqrt(3)/2;$('#depth').value=state.depth;$('#depthNumber').value=Number(state.depth.toFixed(2))}$('#depth').disabled=!!state.equilateralBase;$('#depthNumber').readOnly=!!state.equilateralBase;$('#depthNumber').setAttribute('aria-readonly',!!state.equilateralBase);$('#depthNumber').classList.toggle('computed',!!state.equilateralBase);$('#equilateralBase').textContent='正三角底面';$('#equilateralBase').setAttribute('aria-label',state.equilateralBase?'正三角底面，当前已锁定，点击解除':'正三角底面，点击锁定比例');$('#equilateralBase').classList.toggle('selected',!!state.equilateralBase);$('#equilateralBase').setAttribute('aria-pressed',!!state.equilateralBase);}

function setupApexCenter(){const control=$('#apex').closest('.control');control.classList.add('apexControl');const button=document.createElement('button');button.type='button';button.id='apexCenter';button.textContent='顶点居中';button.title='顶点投影位于底面重心：距底边为底面进深的 1/3（33.33%），不是 50%';button.onclick=()=>{state.apex=100/3;sync()};control.append(button);syncApexCenter();}
function syncApexCenter(){const button=$('#apexCenter');if(!button)return;const centered=Math.abs(state.apex-100/3)<.0001;button.classList.toggle('selected',centered);button.setAttribute('aria-pressed',centered);button.setAttribute('aria-label',centered?'顶点居中，当前已在底面重心':'顶点居中，将顶点投影移至底面重心');}

function standardEdgeRadius(params){return params.length*(isFreeQuad(params)?.0014:isRI(params)?Math.min(params.length,params.depth)/params.length*.001:isTO(params)?.006:isFT(params)?Math.min(params.length,params.depth)/params.length*.0018:isRegionalPoly(params)?Math.min(params.length,params.depth)/params.length*.006:(isTA(params)||isSJ(params))?0.0035:isSquare(params)?0.0025:0.0095); }

function renderDimensionSummary(modelName){const box=$('#modelDimensionBadge');if(!box)return;const values=[['型号',modelName],[isSquare()?'底面宽度':'底边长度',Number(state.length.toFixed(2))+' cm'],[isSquare()?'底面进深':'底面高（进深）',Number(state.depth.toFixed(2))+' cm'],['锥高',Number(state.height.toFixed(2))+' cm']];if(!box.querySelector('.dimensionMetric')){box.replaceChildren();values.forEach(()=>{const metric=document.createElement('div');metric.className='dimensionMetric';metric.append(document.createElement('span'),document.createElement('strong'));box.append(metric)})}box.querySelectorAll('.dimensionMetric').forEach((m,i)=>{m.children[0].replaceChildren(document.createTextNode(values[i][0]));const en=document.createElement('small');en.className='englishLabel';en.textContent=['Model','Base Length','Base Depth','Height'][i];m.children[0].append(en);m.children[1].textContent=values[i][1]});box.setAttribute('aria-label',values.map(v=>v.join('：')).join('，'));}

function getUnobstructedStage(){if(canvas.parentNode?.id==='mobileStage')return {mobile:true,width:w,height:h,offsetX:0,offsetY:0};const rect=canvas.getBoundingClientRect();const sidebar=$('.previewSidebar')?.getBoundingClientRect();const caption=$('#modelDimensionBadge')?.getBoundingClientRect();const topBar=$('.viewerTop')?.getBoundingClientRect();const left=Math.min(w-32,Math.max(14,sidebar?sidebar.right-rect.left+18:14));const right=Math.max(left+16,w-18);const heading=$('#shapeCode')?.getBoundingClientRect();const top=Math.min(h-32,Math.max(12,topBar?topBar.bottom-rect.top+12:12,heading?heading.bottom-rect.top+10:12));const bottom=Math.max(top+16,Math.min(h-12,caption?caption.top-rect.top-22:h-12));return {width:right-left,height:bottom-top,offsetX:(left+right)/w-1,offsetY:1-(top+bottom)/h};}

function getSafePreviewScale(bounds,stage){if(stage.mobile)return fitMobilePreview(bounds,stage);let extentX=0,extentY=0;const previewCorners=mesh();if(isSJ()&&!sjPairEnabled())previewCorners.push(...previewCorners.map(p=>[p[0],-p[1],p[2]]));const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);for(const p of previewCorners){const x=p[0]-bounds.center[0],y=p[1]-bounds.center[1],z=p[2]-bounds.center[2];const horizontal=x*cy-y*sy,forward=x*sy+y*cy;extentX=Math.max(extentX,Math.abs(horizontal));extentY=Math.max(extentY,Math.abs(((isFT()||isTO())?forward:-forward)*sp+z*cp))}const fit=Math.min(stage.width*.47/Math.max(extentX,.001),stage.height*.47/Math.max(extentY,.001));const baseline=Math.min(stage.width,stage.height)*.94/(2*bounds.radius);return Math.min(fit,baseline*1.75);}

function restorePresetSelection(){const fields=['length','depth','height','apex'];const exact=Object.entries(TRI_STANDARD_PRESETS).find(([name,p])=>fields.every(k=>Math.abs(p[k]-state[k])<.001));const aliases={'SJ-3':'SJ-12',A1:'A1h',A2:'A2h',A3:'A3h',A4:'A4h',A5:'A5h',A6:'A6l',A7:'A6h'};setupPresetModels.selection=exact?exact[0]:(aliases[state.presetName]||state.presetName||'A1h');if(!TRI_STANDARD_PRESETS[setupPresetModels.selection])setupPresetModels.selection='A1h';}

function selectionCount(){return saved.reduce((sum,item)=>sum+selectedQuantity(item)*piecesPerUnit(item.params),0)}
function selectionKey(p){return JSON.stringify({dimensions:['length','depth','height','apex'].map(k=>Number(p[k].toFixed(4))),faces:[1,2,3].map(id=>{const f=p.faces?.[id]||{color:p.color,finish:'sand'};return {color:f.color,finish:f.finish,wood:!!f.wood,pattern:f.pattern||null,splitSlope:f.pattern?f.splitSlope:null}})})}
function colorName(hex){if(hex.toLowerCase()==='#315f50')return '深绿 / Deep Green';const c=standardPalette.find(c=>c[2]===hex);return c?c[0]+' / '+c[3]:hex.toUpperCase()}
function materialSummary(p){const faces=[1,2,3].map(id=>p.faces?.[id]||{color:p.color,finish:'sand'});const describe=f=>(f.pattern==='ta-original'?'分区双色 / Two-tone · '+colorName(p.taSplitColors?.base||'#121212')+' + '+colorName(p.taSplitColors?.tip||'#f5f5f5'):colorName(f.color))+' · '+finishName(f.finish);return faces.every(f=>f.color===faces[0].color&&f.finish===faces[0].finish&&f.pattern===faces[0].pattern)?describe(faces[0]):faces.map((f,i)=>String.fromCharCode(65+i)+' 面 '+describe(f)).join(' / ')}
function setupQuickSelection(){$('#export')?.remove();const color=$('#color');color.type='hidden';document.body.append(color);$('.customDetails')?.remove();$('.paletteNote')?.remove();$('.workbenchTitle')?.remove();$('.edition')?.remove();$('#shapeCode').hidden=false;$('#shapeCode').innerHTML='<strong>三棱锥</strong><small>Triangular Pyramid</small>';const previewNav=document.querySelector('header nav');const buildButton=document.createElement('button');buildButton.type='button';buildButton.className='active';buildButton.textContent='开始搭建';buildButton.onclick=()=>$('#saved').close();previewNav.querySelector('.active').replaceWith(buildButton);previewNav.classList.add('headerNavigation');$('.viewerBottom>span:first-child').textContent='';const oldName=$('#name');oldName.type='hidden';document.body.append(oldName);$('.saveName')?.remove();const footer=$('.saveBar');footer.classList.add('quickSaveBar');const summary=document.createElement('div');summary.className='quickSelectionSummary';summary.innerHTML='<strong id="quickModel"></strong><span id="quickMaterials"></span>';const quantity=document.createElement('label');quantity.className='addQuantity';quantity.innerHTML='数量<input id="addQuantity" type="number" value="1" min="1" max="99" step="1" inputmode="numeric">';footer.prepend(summary,quantity);$('#save').innerHTML='加入我的选择 <span>＋</span>';const nav=$('#library');nav.firstChild.textContent='我的选择 ';const title=$('#saved h2');title.textContent='我的选择';const note=$('#saved>.muted');note.remove();const sub=$('#saved .eyebrow');sub.id='selectionTotal';sub.textContent='';}
function syncQuickSelection(){if(!$('#quickModel'))return;const name=setupPresetModels.selection;const p=TRI_STANDARD_PRESETS[name];const standard=p&&['length','depth','height','apex'].every(k=>Math.abs(p[k]-state[k])<.001);$('#quickModel').textContent=standard?name:(name?name+' · 自定义':'自定义三角锥');$('#quickMaterials').textContent=materialSummary(state)}

function finishName(finish){return finish==='smooth'?'光面':finish==='fineSand'?'细砂（120目）':'常规砂（80目）'}

function setupBilingualLabels(){const add=(el,text)=>{if(!el)return;const en=document.createElement('small');en.className='englishLabel';en.textContent=text;el.append(en)};add($('.rotationSliderHeading>span'),'Rotation');add($('.sidebarViews .sidebarHeading'),'Views');add($('.presetPanel .sidebarHeading'),'Models');add($('.settings .scopeHeading'),'Color & Surface');add($('.settings .colorHead'),'Color Palette');add($('.finishRow>span'),'Surface');[['length','Base Length'],['depth','Base Depth'],['height','Height'],['apex','Apex Position']].forEach(([id,text])=>add($('#'+id).closest('.control').querySelector('label'),text));[['sand','Standard · 80 grit'],['fineSand','Fine · 120 grit'],['smooth','Smooth']].forEach(([id,text])=>add($('#'+id),text));document.querySelectorAll('[data-view]').forEach(b=>add(b,{perspective:'Perspective',top:'Top',front:'Front'}[b.dataset.view]));add($('#resetView'),'Reset');add($('.headerNavigation .active'),'Build');add($('#library'),'My Selection');add($('#save'),'Add to Selection');}

function isSquare(p=state){return p.shape==='square-pyramid'}
function shapeName(p=state){return isTO(p)?(p.toSet?'折角四棱锥 · 双件':p.toProfile==='TO-1'?'凹底四棱锥':'菱底四棱锥'): isFT(p)?'斜顶五棱体': isFreeQuad(p)?'异形四棱锥':isRI(p)?'五棱体':isPE(p)?'斜棱体':isAR(p)?'长棱体':isSN(p)?'六棱体':isSJ(p)?'斜三棱锥':isTA(p)?'长三棱锥':isSquare(p)?'四棱锥':'三棱锥'}
function isTA(p=state){return p.shape==='ta-wedge'}
function isSJ(p=state){return p.shape==='sj-pyramid'}
function isSN(p=state){return p.shape==='sn-polyhedron'}
function isAR(p=state){return p.shape==='ar-ridge'}
function isPE(p=state){return p.shape==='pe-ridge'}
function isRI(p=state){return p.shape==='ri-volume'}
function isFreeQuad(p=state){return p.shape==='free-quad-pyramid'}
function isFT(p=state){return p.shape==='ft-volume'}
function isRegionalPoly(p=state){return isTO(p)|| isFT(p)||isSN(p)||isAR(p)||isPE(p)||isRI(p)}
function regionalDefaults(p=state){return isRI(p)?{top:'#de5307',edge:'#f1f0ea'}:isPE(p)?{top:'#008f39',edge:'#f1f0ea'}:isAR(p)?{top:'#f1f0ea',edge:'#de5307'}:{top:'#008ff0',edge:'#f1f0ea'}}
function faceCount(p=state){return isTO(p)?4: isFT(p)?(p.ftSet||p.ftProfile!=='FT-3'?6:5): isRI(p)?5:isSN(p)?6:(isSquare(p)||isFreeQuad(p)||isAR(p)||isPE(p))?4:3}
function faceIds(p=state){return Array.from({length:faceCount(p)},(_,i)=>i+1)}
function catalog(){return isTO()?TO_STANDARD_PRESETS: isFT()?FT_STANDARD_PRESETS: isFreeQuad()?QUAD_STANDARD_PRESETS:isRI()?RI_STANDARD_PRESETS:isPE()?PE_STANDARD_PRESETS:isAR()?AR_STANDARD_PRESETS:isSN()?SN_STANDARD_PRESETS:isSJ()?SJ_STANDARD_PRESETS:isTA()?TA_STANDARD_PRESETS:isSquare()?SF_STANDARD_PRESETS:TRI_STANDARD_PRESETS}
function parameterKeys(){return isTO()?['length','depth','height','toProfile','toSet']: isFT()?(state.ftSet?['length','height','ftSet']:ftIsApex()?['length','height','ftProfile','ftSet','ftBases','apex','apexX']:['length','height','ftProfile','ftSet','ftTopSize','ftBases','ftTopShapes','ftTopCenters']): isFreeQuad()?['length','depth','height','apex','apexX','quadPoints']:isRI()?['length','depth','height','riProfile','riInset','riShoulder','riBase','riTop']:isPE()?['length','depth','height','peProfile','pePair','peHand','peBase','peTop']:isAR()?(isAE()?['length','depth','height','arProfile','aePair','aeSlope']:['length','depth','height','arProfile','arSlope']):isSN()?['length','depth','height','snProfile','snPair']:isSJ()?['length','depth','height','apex','apexX','baseTipX','mirrorY','sjPair']:isSquare()?['length','depth','height','apex','apexX']:['length','depth','height','apex']}
function singleMesh(model=state){const l=model.length,d=model.depth,h=model.height;if(isTO(model)){const p=TO_PROFILES[model.toProfile]||TO_PROFILES['TO-1'];return p.vertices.map(v=>[(v[0]-.5)*l,(v[1]-.5)*d,v[2]*h])}if(isFT(model))return ftModelVertices(model);if(isFreeQuad(model)){const points=model.quadPoints||QUAD_STANDARD_PRESETS['Q1'].quadPoints,b=quadBounds(points);return [...points.map(p=>[p[0]-b.cx,p[1]-b.cy,0]),[(model.apexX/100-.5)*b.width,(model.apex/100-.5)*b.depth,h]]}if(isRI(model))return riModelVertices(model);if(isPE(model))return peModelVertices(model);if(isAR(model)&&isAE(model))return aeSingleCorners(model);if(isAR(model)){const p=AR_PROFILES[model.arProfile]||AR_PROFILES['AR-1'],angle=arSlopeValue(model),ridge=angle>=90?0:h/Math.tan(angle*Math.PI/180);return p.vertices.map(v=>[(v[0]-.5)*l,v[2]>.999?ridge-d/2:(v[1]-.5)*d,v[2]*h])}if(isSN(model)){const p=SN_PROFILES[model.snProfile]||SN_PROFILES['SN-1'];return p.vertices.map(v=>[(v[0]-.5)*l,(v[1]-.5)*d,v[2]*h])}if(isSJ(model)){const y=model.mirrorY?-1:1;return [[-l/2,-y*d/2,0],[l/2,-y*d/2,0],[l*((model.baseTipX??50)/100-.5),y*d/2,0],[l*((model.apexX??50)/100-.5),y*(-d/2+d*model.apex/100),h]]}if(isSquare(model))return [[-l/2,-d/2,0],[l/2,-d/2,0],[l/2,d/2,0],[-l/2,d/2,0],[-l/2+l*(model.apexX??50)/100,-d/2+d*model.apex/100,h]];return [[-l/2,-d/2,0],[l/2,-d/2,0],[0,d/2,0],[0,-d/2+d*model.apex/100,h]]}
function targetFaces(){return selectedFace===0?faceIds():[selectedFace]}
function materialSummary(p){if(isRegionalPoly(p)&&p.snMode==='two-tone')return (isAR(p)&&!isAE(p)?'坡面 '+Number(arSlopeValue(p).toFixed(1))+'° · ':'')+'分区双色 / Two-tone · '+((isAR(p)||isPE(p)||isRI(p))?'主面 ':'顶面 ')+colorName(p.snColors?.top||regionalDefaults(p).top)+' + '+((isAR(p)||isPE(p)||isRI(p))?'侧面 ':'周边 ')+colorName(p.snColors?.edge||regionalDefaults(p).edge)+' · '+finishName(p.faces?.[1]?.finish||'sand');const faces=faceIds(p).map(id=>p.faces?.[id]||{color:p.color,finish:'sand'});const describe=f=>(f.pattern==='ta-original'?'分区双色 / Two-tone · '+colorName(p.taSplitColors?.base||'#121212')+' + '+colorName(p.taSplitColors?.tip||'#f5f5f5'):colorName(f.color))+' · '+finishName(f.finish);return faces.every(f=>f.color===faces[0].color&&f.finish===faces[0].finish&&f.pattern===faces[0].pattern)?describe(faces[0]):faces.map((f,i)=>String.fromCharCode(65+i)+' 面 '+describe(f)).join(' / ')}
function selectionKey(p){return JSON.stringify({shape:p.shape||'triangular-pyramid',toProfile:isTO(p)?p.toProfile:null,toSet:isTO(p)?!!p.toSet:null,ftProfile:isFT(p)?p.ftProfile:null,ftSet:isFT(p)?!!p.ftSet:null,ftBases:ftIsApex(p)?p.ftBases:null,ftTopSize:isFT(p)&&!p.ftSet&&!ftIsApex(p)?p.ftTopSize:null,ftTopShapes:isFT(p)&&!p.ftSet?p.ftTopShapes:null,ftTopCenters:isFT(p)&&!p.ftSet?p.ftTopCenters:null,quad:isFreeQuad(p)?quadFingerprint(p):null,riProfile:isRI(p)?p.riProfile:null,riEdit:isRI(p)?{base:p.riBase||null,top:p.riTop||null}:null,riInset:isRI(p)?(p.riInset??.28):null,riShoulder:isRI(p)?(p.riShoulder??.6):null,peProfile:isPE(p)?p.peProfile:null,peEdit:isPE(p)?{pair:!!p.pePair,hand:p.peHand||'L',base:p.peBase||null,top:p.peTop||null}:null,arProfile:isAR(p)?p.arProfile:null,aePair:isAE(p)?!!p.aePair:null,aeSlope:isAE(p)?aeSideAngle(p):null,arSlope:isAR(p)?Number(arSlopeValue(p).toFixed(4)):null,snProfile:isSN(p)?p.snProfile:null,snPair:isSN(p)?!!p.snPair:null,snColors:isRegionalPoly(p)&&p.snMode==='two-tone'?p.snColors:null,splitColors:isTA(p)&&p.faces?.some(f=>f.pattern==='ta-original')?(p.taSplitColors||{base:'#121212',tip:'#f5f5f5'}):null,dimensions:['length','depth','height','apex'].map(k=>Number(p[k].toFixed(4))),apexX:(isSquare(p)||isFreeQuad(p)||isSJ(p)||ftIsApex(p))?Number((p.apexX??50).toFixed(4)):null,sjProfile:isSJ(p)?{baseTipX:p.baseTipX??50,mirrorY:!!p.mirrorY,pair:!!p.sjPair}:null,faces:faceIds(p).map(id=>{const f=p.faces?.[id]||{color:p.color,finish:'sand'};return {color:f.color,finish:f.finish,wood:!!f.wood,pattern:f.pattern||null,splitSlope:f.pattern?f.splitSlope:null}})})}
function syncEquilateralBase(){if(!$('#equilateralBase'))return;state.equilateralBase??=false;if(state.equilateralBase)state.depth=state.length*(isSquare()?1:Math.sqrt(3)/2);$('#depth').disabled=!!state.equilateralBase;$('#depthNumber').readOnly=!!state.equilateralBase;$('#depthNumber').setAttribute('aria-readonly',!!state.equilateralBase);$('#depthNumber').classList.toggle('computed',!!state.equilateralBase);const b=$('#equilateralBase');b.textContent=isSquare()?'正方形底面':'正三角底面';b.title=isSquare()?'底面宽度等于底面进深 / Square base':'底面高 = 底边长度 × √3 / 2';b.classList.toggle('selected',!!state.equilateralBase);b.setAttribute('aria-pressed',!!state.equilateralBase)}
function syncApexCenter(){const b=$('#apexCenter');if(!b)return;const centerXY=isFreeQuad()?quadCenterPercent(state):{x:isSJ()?(100+(state.baseTipX??50))/3:50,y:isSquare()?50:100/3};const centerX=centerXY.x;const centered=Math.abs(state.apex-centerXY.y)<.0001&&(!(isSquare()||isSJ()||isFreeQuad())||Math.abs((state.apexX??50)-centerX)<.0001);b.classList.toggle('selected',centered);b.setAttribute('aria-pressed',centered);b.title='顶点投影移到底面中心 / Center Apex';b.onclick=()=>{state.apex=centerXY.y;if(isSquare()||isSJ()||isFreeQuad())state.apexX=centerX;sync()}}
function restorePresetSelection(){state.shape||='triangular-pyramid';if(isPE()&&/^PE-/.test(state.presetName||'')){state.presetName=state.presetName.replace('PE-','PE')+'L';state.pePair??=false;state.peHand??='L'}if(isAE()&&state.presetName)state.presetName=({"AE-12":"AE1","AE-1":"AE1L","AE-2":"AE1R","AE-34":"AE2","AE-3":"AE2L","AE-4":"AE2R"})[state.presetName]||state.presetName;if(isRI()){state.riInset??=.28;state.riShoulder??=.6}if(isSN()){state.snPair??=false;if(SN_MODEL_ALIASES[state.presetName])state.presetName=SN_MODEL_ALIASES[state.presetName]}const cat=catalog(),exact=Object.entries(cat).find(([n,p])=>parameterMatches(p));const aliases={A1:'A1h',A2:'A2h',A3:'A3h',A4:'A4h',A5:'A5h',A6:'A6l',A7:'A6h'};setupPresetModels.selection=exact?exact[0]:(aliases[state.presetName]||state.presetName||Object.keys(cat)[0]);if(!cat[setupPresetModels.selection])setupPresetModels.selection=Object.keys(cat)[0];setupPresetModels.catalog=cat}
function syncPresetModels(){if(!$('#presetButtons'))return;const name=setupPresetModels.selection,p=catalog()[name],match=p&&parameterMatches(p);document.querySelectorAll('[data-preset]').forEach(b=>{b.classList.toggle('selected',b.dataset.preset===name);b.setAttribute('aria-pressed',b.dataset.preset===name)});if($('.addQuantity'))$('.addQuantity').firstChild.textContent=(sjPairEnabled()||snPairEnabled())?'组数':'数量';renderDimensionSummary(match?name:name+' · 自定义');if(isSJ()){$('#shapeCode strong').textContent=shapeName()+(state.sjPair?' · 双件':'');$('#shapeCode small').textContent=state.sjPair?'Oblique Triangular Pyramid · Pair':'Oblique Triangular Pyramid';$('.settings').classList.toggle('sjPairSettings',!!state.sjPair);if($('.addQuantity'))$('.addQuantity').firstChild.textContent=state.sjPair?'组数':'数量'}if(isSN()){$('#shapeCode strong').textContent=shapeName()+(state.snPair?' · 双件':'');$('#shapeCode small').textContent=state.snPair?'Hexagonal Volume · Pair':'Hexagonal Volume';if($('.addQuantity'))$('.addQuantity').firstChild.textContent=state.snPair?'组数':'数量'}if(match)state.presetName=name;else delete state.presetName;$('#apexX')&&($('#apexX').value=state.apexX??50);$('#apexXNumber')&&($('#apexXNumber').value=Number((state.apexX??50).toFixed(2)))}
function syncQuickSelection(){if(!$('#quickModel'))return;const name=setupPresetModels.selection,p=catalog()[name],standard=p&&parameterMatches(p);$('#quickModel').textContent=(standard?name:shapeName()+' · 自定义')+((isSJ()&&state.sjPair)||(isSN()&&state.snPair)?' · 双件':'');$('#quickMaterials').textContent=materialSummary(state)}
const geometryDrafts={};
function updateGeometryUI(){ensureDefaultTAStyle();setupPresetModels.catalog=catalog();$('#geometrySelect').value=state.shape||'triangular-pyramid';$('#shapeCode').innerHTML='<strong>'+shapeName()+(isSJ()&&state.sjPair?' · 双件':'')+'</strong><small>'+(isTO()?'Angular Pyramids':isFT()?'Sloped Pentagon Volume':isFreeQuad()?'Quadrilateral Pyramid':isRI()?'Pentagonal Volume':isPE()?'Sloped Ridge Volume':isAR()?'Ridge Volume':isSN()?'Hexagonal Volume':isSJ()?'Oblique Triangular Pyramid':isTA()?'Elongated Triangular Pyramid':isSquare()?'Square Pyramid':'Triangular Pyramid')+'</small>';$('.dimensionDock').classList.toggle('squareControls',isSquare()||isSJ()||isFreeQuad());$('#apexX').closest('.control').hidden=!(isSquare()||isSJ()||isFreeQuad());$('#apex').closest('.control').hidden=isRegionalPoly();$('.dimensionDock').classList.toggle('snControls',isRegionalPoly());$('.dimensionDock').classList.toggle('arControls',isAR());if($('#arSlope'))$('#arSlope').closest('.control').hidden=!isAR();$('#length').closest('.control').querySelector('label').firstChild.textContent=isSquare()?'底面宽度':'底边长度';$('#depth').closest('.control').querySelector('label').firstChild.textContent=isSquare()?'底面进深':'底面高（进深）';$('#equilateralBase').hidden=isTA()||isSJ()||isRegionalPoly()||isFreeQuad();if(isTA()||isSJ()||isRegionalPoly()||isFreeQuad())state.equilateralBase=false;for(const id of ['length','lengthNumber'])$('#'+id).min=isTA()?20:30;for(const id of ['apex','apexNumber'])$('#'+id).min=(isTA()||isSJ()||isFreeQuad())?0:10;$('#depthNumber').title=isSquare()?'底面前后方向的进深 / Base depth':isTA()?'宽端底边到尖端的垂直距离 / Tip-to-base depth':'底边到对面顶点的垂直距离';$('#faceButtons').replaceChildren();['全部面',...faceIds().map(i=>String.fromCharCode(64+i)+' 面')].forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.dataset.face=i;b.onclick=()=>{selectedFace=i;ensureFaces();state.color=state.faces[i||1].color;sync()};$('#faceButtons').append(b)});$('#faceButtons').style.gridTemplateColumns='1.4fr repeat('+faceCount()+',1fr)';$('#presetButtons').replaceChildren();for(const [name,p] of Object.entries(catalog())){const b=document.createElement('button');b.type='button';b.dataset.preset=name;b.textContent=name;b.title=(p.snPair?'镜像双件 · Mirrored Pair · 单件 ':name==='SJ-12'?'镜像双件 · Mirrored Pair · 单件 ':name==='SF-3'?'顶点居中 · Centered Apex · ':'')+formatModelSize(p);b.onclick=()=>{if(isTO()){state.toMaterials??={};state.toMaterials[state.toSet?'TO-12':state.toProfile]={faces:JSON.parse(JSON.stringify(state.faces)),color:state.color}}Object.assign(state,JSON.parse(JSON.stringify(p)));if(isTO()){const material=state.toMaterials?.[name];if(material){state.faces=JSON.parse(JSON.stringify(material.faces));state.color=material.color}else{const f={...state.faces[selectedFace||1],color:'#008ff0',wood:false};state.color='#008ff0';state.faces=Array.from({length:5},()=>({...f}))}selectedFace=0}state.equilateralBase=false;state.presetName=name;setupPresetModels.selection=name;if(isAR()){if(isAE()){yaw=-.2;pitch=65*Math.PI/180;zoom=1}updateGeometryUI()}if(isTO()){if(state.toSet){yaw=0;pitch=55*Math.PI/180;zoom=1}updateGeometryUI()}if(isFT()){if(!state.ftSet)$('.viewer').classList.add('ftBaseMode');updateGeometryUI()}if(isTA())state.faces.forEach(f=>{if(f.pattern==='ta-original')f.splitSlope=TA_ORIGINAL_SPLIT_SLOPES[name]??.23});sync()};$('#presetButtons').append(b)}$('.presetPanel').classList.toggle('sfPresets',isSquare());$('.presetPanel').classList.toggle('taPresets',isTA());$('.presetPanel').classList.toggle('sjPresets',isSJ());$('.presetPanel').classList.toggle('snPresets',isSN());$('.presetPanel').classList.toggle('arPresets',isAR());$('.presetPanel').classList.toggle('pePresets',isPE());$('.presetPanel').classList.toggle('ftPresets',isFT());$('.presetPanel').classList.toggle('toPresets',isTO());$('.presetPanel').classList.toggle('riPresets',isRI());$('.viewer').classList.toggle('ftViewer',isFT());if($('#ftEditorTabs'))$('#ftEditorTabs').hidden=!isFT();if($('#ftBaseEditor'))$('#ftBaseEditor').hidden=!isFT();$('.viewer').classList.toggle('freeQuadViewer',isFreeQuad());if($('#quadEditorTabs'))$('#quadEditorTabs').hidden=!isFreeQuad();if($('#quadBaseEditor'))$('#quadBaseEditor').hidden=!isFreeQuad();for(const id of ['height','heightNumber'])$('#'+id).min=isRI()?5:10;$('.viewer').classList.toggle('snViewer',isRegionalPoly());$('.settings').classList.toggle('snSettings',isRegionalPoly());$('.settings').classList.toggle('taSettings',isTA());$('#reset').onclick=()=>{Object.assign(state,JSON.parse(JSON.stringify(catalog()[setupPresetModels.selection])));state.equilateralBase=false;resetCurrentMaterials();sync()};for(const id of ['length','lengthNumber']){$('#'+id).min=isFreeQuad()?10:isTA()?20:30;$('#'+id).max=isFreeQuad()?400:200}for(const id of ['depth','depthNumber']){$('#'+id).min=isAR()&&!isAE()?5:isFreeQuad()?10:20;$('#'+id).max=isFreeQuad()?400:180}for(const id of ['apexX','apexXNumber']){$('#'+id).min=isFreeQuad()?0:10;$('#'+id).max=isFreeQuad()?100:90}for(const id of ['apex','apexNumber'])$('#'+id).max=isFreeQuad()?100:90;if(isFT()){if(!state.ftEditorVersion){if(state.ftSet){state.length*=150/360.07695}state.ftBases??=Object.fromEntries(FT_COMPONENTS.map(c=>[c.name,ftBaseDefaults(c.name)]));state.ftEditorVersion=1}$('#depthNumber').title='同步调整三件的进深 / Adjust all three depths together';for(const id of ['length','lengthNumber']){$('#'+id).min=20;$('#'+id).max=600}for(const id of ['depth','depthNumber']){$('#'+id).min=15;$('#'+id).max=400}for(const id of ['height','heightNumber'])$('#'+id).min=5}$('.dimensionDock').classList.toggle('quadScaleControls',isFreeQuad());$('#depth').closest('.control').hidden=isFreeQuad();if(isFreeQuad()){$('#length').closest('.control').querySelector('label').firstChild.textContent='底面大小';$('#length').closest('.control').querySelector('.englishLabel').textContent='Base Size';$('#lengthNumber').title='按底面宽度（cm）等比缩放 / Scale base uniformly by width'}else{$('#length').closest('.control').querySelector('.englishLabel').textContent='Base Length';$('#lengthNumber').title=''}buildSingleShell.key=null;getShell.source=null;}
function setupGeometrySelection(){const label=document.createElement('label');label.className='geometryPicker';label.innerHTML='<span>基础造型 <small>Geometry</small></span><select id="geometrySelect" aria-label="选择基础造型"><option value="triangular-pyramid">三棱锥 · Triangular Pyramid</option><option value="square-pyramid">四棱锥 · Square Pyramid</option><option value="ta-wedge">长三棱锥 · Elongated Triangular Pyramid</option><option value="sj-pyramid">斜三棱锥 · Oblique Triangular Pyramid</option><option value="sn-polyhedron">六棱体 · Hexagonal Volume</option><option value="ar-ridge">长棱体 · Ridge Volume</option><option value="pe-ridge">斜棱体 · Sloped Ridge Volume</option><option value="ri-volume">五棱体 · Pentagonal Volume</option><option value="to-pyramids">折角四棱锥 · Angular Pyramids</option><option value="ft-volume">斜顶五棱体 · Sloped Pentagon Volume</option><option value="free-quad-pyramid">异形四棱锥 · Quadrilateral Pyramid</option></select>';document.querySelector('header .brand').after(label);const control=document.createElement('div');control.className='control';control.innerHTML='<label for="apexX">顶点左右位置<span class="numberWrap"><input id="apexXNumber" type="number" min="10" max="90" step=".01" value="50">%</span><small class="englishLabel">Apex Left / Right</small></label><input id="apexX" type="range" min="10" max="90" step=".01" value="50">';$('#controls').append(control);['apexX','apexXNumber'].forEach(id=>{$('#'+id).oninput=e=>{if(e.target.value==='')return;const v=Number(e.target.value);if(Number.isFinite(v)){state.apexX=Math.max(Number($('#apexX').min),Math.min(Number($('#apexX').max),v));sync()}}});$('#geometrySelect').onchange=e=>{geometryDrafts[state.shape||'triangular-pyramid']=JSON.parse(JSON.stringify(state));const shape=e.target.value;if(shape==='ar-ridge'){const previous=geometryDrafts[shape];state={...state,...previous,shape,equilateralBase:false,...AR_STANDARD_PRESETS['AR-2'],presetName:'AR-2'};if(!previous){state.snMode='two-tone';state.snColors=regionalDefaults(state);state.faces=Array.from({length:5},()=>({color:'#f1f0ea',finish:'sand',wood:false}));state.color=state.snColors.top}}else if(geometryDrafts[shape])state=JSON.parse(JSON.stringify(geometryDrafts[shape]));else {state={...state,shape,equilateralBase:false,faces:JSON.parse(JSON.stringify(state.faces))};const cat=catalog(),first=Object.keys(cat)[0];Object.assign(state,cat[first]);state.presetName=first;if(isTO()){state.snMode='face';state.faces=Array.from({length:5},()=>({color:'#008ff0',finish:'sand',wood:false}));state.color='#008ff0'}if(isFT()){state.snMode='face';state.snColors={top:'#008ff0',edge:'#f1f0ea'};state.faces=Array.from({length:7},()=>({color:'#008ff0',finish:'sand',wood:false}));state.color='#008ff0'}if(isFreeQuad()||isSquare()){if(isFreeQuad())state.quadPoints=JSON.parse(JSON.stringify(cat[first].quadPoints));state.faces=Array.from({length:5},()=>({color:'#e5d8bd',finish:'smooth',wood:true}));state.color='#e5d8bd'}if(isRI()){state.snMode='face';state.snColors=regionalDefaults();state.faces=Array.from({length:6},()=>({color:'#8a9597',finish:'sand',wood:false}));state.color='#8a9597'}if(isPE()){delete state.snMode;state.snColors=regionalDefaults();state.faces=Array.from({length:5},()=>({color:'#f1f0ea',finish:'sand',wood:false}));state.color=state.snColors.top}if(isAR()){delete state.snMode;state.snColors=regionalDefaults();state.faces=Array.from({length:5},()=>({color:'#f1f0ea',finish:'sand',wood:false}))}if(isSN()){delete state.snMode;state.faces=Array.from({length:7},()=>({color:'#008ff0',finish:'sand',wood:false}));state.snColors={top:'#008ff0',edge:'#f1f0ea'}}if(isSJ()){state.color='#c1121c';state.faces=Array.from({length:4},()=>({color:'#c1121c',finish:'sand',wood:false}));delete state.taMode}if(isTA()){delete state.taMode;state.taSplitColors={base:'#008ff0',tip:'#f1f0ea'}}}selectedFace=0;restorePresetSelection();const view=defaultPerspective();yaw=view.yaw;pitch=view.pitch;zoom=1;if(isFreeQuad())$('.viewer').classList.add('quadBaseMode');updateGeometryUI();sync()};state.shape='triangular-pyramid';updateGeometryUI();sync()}

$('#geometrySelect').value='square-pyramid';$('#geometrySelect').onchange({target:$('#geometrySelect')});$('.dimensionDock').before($('#modelDimensionBadge'));
window.addEventListener('beforeunload',()=>{try{sessionStorage.setItem('matter-live-draft-v1',JSON.stringify({state,yaw,pitch,zoom}))}catch{}});try{const draft=JSON.parse(sessionStorage.getItem('matter-live-draft-v1')||'null');if(draft&&draft.state&&['length','depth','height','apex'].every(k=>Number.isFinite(draft.state[k]))){state=draft.state;yaw=draft.yaw??yaw;pitch=draft.pitch??pitch;zoom=draft.zoom??zoom;restorePresetSelection();updateGeometryUI();sync()}}catch{}


if(!sessionStorage.getItem('matter-ta-introduced-v1')){sessionStorage.setItem('matter-ta-introduced-v1','1');$('#geometrySelect').value='ta-wedge';$('#geometrySelect').onchange({target:$('#geometrySelect')});const view=defaultPerspective();yaw=view.yaw;pitch=view.pitch;zoom=1;draw()}

function defaultPerspective(){return isTO()?{yaw:0,pitch:55*Math.PI/180}: isFT()?{yaw:0,pitch:65*Math.PI/180}: isFreeQuad()?{yaw:-.4,pitch:.85}:isRI()?{yaw:0,pitch:78*Math.PI/180}:isPE()?{yaw:179*Math.PI/180,pitch:89*Math.PI/180}:isAR()?{yaw:-.35,pitch:.9}:isSN()?{yaw:-177*Math.PI/180,pitch:89*Math.PI/180}:isSJ()?{yaw:-28*Math.PI/180,pitch:58*Math.PI/180}:isTA()?{yaw:115*Math.PI/180,pitch:62*Math.PI/180}:{yaw:-.48,pitch:.62}}

function setupOriginalTAColorScheme(){const modes=document.createElement('div');modes.id='taColorModes';modes.setAttribute('role','group');modes.setAttribute('aria-label','配色模式 / Color Mode');modes.innerHTML='<button type="button" id="taOriginalScheme">分区双色<small>Two-tone</small></button><button type="button" id="exitTASplit">单面配色<small>Face Colors</small></button>';$('.scopeHeading').append(modes);$('#taOriginalScheme').onclick=()=>{if(twoToneActive())return;activateTATwoTone();sync()};$('#exitTASplit').onclick=()=>{if(!twoToneActive())return;exitTATwoTone()};const regions=document.createElement('div');regions.id='taRegionButtons';regions.innerHTML='<button type="button" data-region="base"><i></i>宽端<small>Base</small></button><button type="button" data-region="tip"><i></i>尖端<small>Tip</small></button>';$('#faceButtons').after(regions);regions.querySelectorAll('[data-region]').forEach(button=>button.onclick=()=>{if(isRegionalPoly()){snRegion=button.dataset.region==='base'?'top':'edge';state.color=state.snColors?.[snRegion]||regionalDefaults()[snRegion]}else{taSplitRegion=button.dataset.region;state.color=state.taSplitColors?.[taSplitRegion]||(taSplitRegion==='base'?'#008ff0':'#f1f0ea')}sync()});syncColorScheme()}
function syncColorScheme(){const b=$('#taOriginalScheme');if(!b)return;const active=twoToneActive();$('#taColorModes').hidden=!(isTA()||isRegionalPoly());b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active);$('#exitTASplit').classList.toggle('selected',!active);$('#exitTASplit').setAttribute('aria-pressed',!active);$('#faceButtons').hidden=active;$('#taRegionButtons').hidden=!active;if(isRegionalPoly()){if(!active)return;const top=snRegion==='top';$('#scopeLabel').textContent=top?((isAR()||isPE()||isRI())?'主面区域 / Main':'顶面区域 / Top'):((isAR()||isPE()||isRI())?'侧面区域 / Sides':'周边区域 / Sides');$('#taRegionButtons').querySelectorAll('[data-region]').forEach(button=>{const region=button.dataset.region==='base'?'top':'edge';const selected=region===snRegion;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',selected);button.childNodes[1].textContent=region==='top'?((isAR()||isPE()||isRI())?'主面':'顶面'):((isAR()||isPE()||isRI())?'侧面':'周边');button.querySelector('small').textContent=region==='top'?((isAR()||isPE()||isRI())?'Main':'Top'):'Sides';button.querySelector('i').style.background=state.snColors?.[region]||regionalDefaults()[region]});return}$('#taRegionButtons').querySelectorAll('[data-region]').forEach(button=>{button.childNodes[1].textContent=button.dataset.region==='base'?'宽端':'尖端';button.querySelector('small').textContent=button.dataset.region==='base'?'Base':'Tip'});if(active){$('#scopeLabel').textContent=taSplitRegion==='base'?'宽端区域 / Base':'尖端区域 / Tip';$('#taRegionButtons').querySelectorAll('[data-region]').forEach(button=>{const current=button.dataset.region===taSplitRegion;button.classList.toggle('selected',current);button.setAttribute('aria-pressed',current);button.querySelector('i').style.background=state.taSplitColors?.[button.dataset.region]||(button.dataset.region==='base'?'#008ff0':'#f1f0ea')})}}
setupOriginalTAColorScheme();

function twoToneActive(){if(isRegionalPoly())return state.snMode==='two-tone';return isTA()&&faceIds().every(id=>state.faces?.[id]?.pattern==='ta-original')}
function exitTATwoTone(){if(isRegionalPoly()){const regions=snSurfaceRegions();faceIds().forEach(id=>{state.faces[id].color=state.snColors?.[regions[id]]||regionalDefaults()[regions[id]]});state.snMode='face';selectedFace=0;state.color=state.faces[1].color;sync();return}state.taMode='face';ensureFaces();const base=state.taSplitColors?.base||'#121212';faceIds().forEach(id=>{delete state.faces[id].pattern;delete state.faces[id].splitSlope;state.faces[id].color=base});selectedFace=0;state.color=base;sync()}

function activateTATwoTone(){if(isRegionalPoly()){activateSNTwoTone();return}ensureFaces();state.taMode='two-tone';state.taSplitColors??={base:'#008ff0',tip:'#f1f0ea'};const slope=TA_ORIGINAL_SPLIT_SLOPES[setupPresetModels.selection]??.23;faceIds().forEach(id=>{state.faces[id]={...state.faces[id],color:state.taSplitColors.base,wood:false,pattern:'ta-original',splitSlope:slope}});selectedFace=0;taSplitRegion='base';state.color=state.taSplitColors.base}
function ensureDefaultTAStyle(){if(isRegionalPoly()&&!state.snMode)activateSNTwoTone();if(isTA()&&!state.taMode){state.taSplitColors={base:'#008ff0',tip:'#f1f0ea'};activateTATwoTone()}}
ensureDefaultTAStyle();sync();

if(!sessionStorage.getItem('matter-sj-introduced-v1')){sessionStorage.setItem('matter-sj-introduced-v1','1');$('#geometrySelect').value='sj-pyramid';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

function sjPairEnabled(p=state){return isSJ(p)&&!!p.sjPair}
function mesh(){if(isPE()&&state.pePair)return pePairCorners(singleMesh(),state);if(isFT()&&state.ftSet)return ftSetCorners(state);const corners=singleMesh();if(snPairEnabled())return snMirrorCorners(corners);if(!sjPairEnabled())return corners;const shift=state.depth*.62;return [...corners.map(p=>[p[0],p[1]+shift,p[2]]),...corners.map(p=>[p[0],-p[1]-shift,p[2]])]}
function getShell(){if(isPE()&&state.pePair)return buildPEPairShell();if(snPairEnabled())return buildSNMirrorShell();if(aePairEnabled())return buildAEPairShell();if(isTO()&&state.toSet)return buildTOSetShell();if(isFT()&&state.ftSet)return buildFTSetShell();const single=buildSingleShell();if(!sjPairEnabled()&&!snPairEnabled())return single;if(getShell.source===single)return getShell.pair;const sn=snPairEnabled(),shift=sn?state.length*.58:state.depth*.62,count=single.vertices.length;const first=p=>sn?[p[0]-shift,p[1],p[2]]:[p[0],p[1]+shift,p[2]],second=p=>sn?[shift-p[0],p[1],p[2]]:[p[0],-p[1]-shift,p[2]],flip=n=>sn?[-n[0],n[1],n[2]]:[n[0],-n[1],n[2]];const vertices=[...single.vertices.map(first),...single.vertices.map(second)],normals=[...single.normals.map(n=>[...n]),...single.normals.map(flip)],faces=[...single.faces.map(f=>({...f,component:0})),...single.faces.map(f=>({...f,v:[f.v[0]+count,f.v[2]+count,f.v[1]+count],normal:flip(f.normal),component:1}))];getShell.source=single;getShell.pair={vertices,normals,faces};return getShell.pair}

function parameterMatches(p){return parameterKeys().every(k=>['ftTopShapes','ftTopCenters','peBase','peTop','riBase','riTop'].includes(k)?JSON.stringify(p[k]||{})===JSON.stringify(state[k]||{}):k==='ftBases'?JSON.stringify(p.ftBases||{})===JSON.stringify(state.ftBases||{}):k==='quadPoints'?JSON.stringify(quadFingerprint(p))===JSON.stringify(quadFingerprint(state)):typeof p[k]==='number'?Math.abs(p[k]-(state[k]??50))<.001:p[k]===state[k])}
function activateSNTwoTone(){ensureFaces();if(isRI()&&!state.riTwoToneDefaultsV2){state.snColors=regionalDefaults();state.riTwoToneDefaultsV2=true;faceIds().forEach(id=>state.faces[id].finish='sand');yaw=0;pitch=78*Math.PI/180;zoom=1}state.snMode='two-tone';state.snColors??=regionalDefaults();selectedFace=0;snRegion='top';state.color=state.snColors.top;faceIds().forEach(id=>{delete state.faces[id].pattern;state.faces[id].wood=false})}
function snSurfaceRegions(){const regions={};const m=buildSourceShell();m.faces.forEach(f=>{regions[f.id]=f.snRegion});return regions}
function buildSourceShell(){const cacheKey=JSON.stringify([state.shape,state.toProfile,(isFT()&&ftDragging()||isAE()&&!!setupAESlope.dragging||isPE()&&peDragging()||isRI()&&riDragging()),isFT()?state.ftTopSize:null,isFT()?state.ftTopShapes?.[state.ftProfile]:null,isFT()?state.ftTopCenters?.[state.ftProfile]:null,isFT()?state.apex:null,isFT()?state.apexX:null,state.ftProfile,state.ftSet,state.ftBasePoints||state.ftBases?.[state.ftProfile],state.snProfile,state.arProfile,state.aeSlope,state.peProfile,state.peBase,state.peTop,state.peHand,state.riProfile,state.riBase,state.riTop,state.riInset,state.riShoulder,state.arSlope,state.length,state.depth,state.height,state.thickness]);if(buildSourceShell.key===cacheKey)return buildSourceShell.data;const draft=(isFT()&&ftDragging()||isAE()&&!!setupAESlope.dragging||isPE()&&peDragging()||isRI()&&riDragging()),corners=singleMesh(),profile=isTO()?{triangles:TO_PROFILES[state.toProfile].triangles.map((v,i)=>({v,region:'top',logical:i+1}))}:ftHasFreeFaces(state)?ftHullProfile(corners):isFT()?(FT_PROFILES[state.ftProfile]||FT_PROFILES['FT-1']):isRI()?(state.riBase||state.riTop?riHullProfile(corners):(RI_PROFILES[state.riProfile]||RI_PROFILES['RI-1'])):isPE()?peHullProfile(corners):isAR()?(AR_PROFILES[state.arProfile]||AR_PROFILES['AR-1']):(SN_PROFILES[state.snProfile]||SN_PROFILES['SN-1']);const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return l>1e-12?a.map(x=>x/l):[0,0,1]};const center=[0,1,2].map(k=>corners.reduce((sum,v)=>sum+v[k],0)/corners.length);const planes=[{n:[0,0,-1],d:0,region:'edge'}];const triangles=profile.triangles.map(t=>{let n=unit(cross(sub(corners[t.v[1]],corners[t.v[0]]),sub(corners[t.v[2]],corners[t.v[0]])));let d=dot(n,corners[t.v[0]]);if(dot(n,center)>d){n=n.map(x=>-x);d=-d}let id=planes.findIndex(q=>dot(q.n,n)>.999999&&Math.abs(q.d-d)<.001);if(id<0){id=planes.length;planes.push({n,d,region:t.region,logical:t.logical})}return {...t,id}});const radius=isTO()?state.length*.006:Math.min(state.length,state.depth)*(isFT()?.0018:isRI()?.001:.006),thickness=state.thickness||1.8;function values(p,inner){return planes.map((q,i)=>dot(q.n,p)-q.d+(inner&&i?thickness:0))}function localRadius(p){if(!isTO()||state.toProfile!=='TO-2')return radius;let distance=Infinity;for(const v of corners)if(v[2]<.0001)distance=Math.min(distance,Math.hypot(p[0]-v[0],p[1]-v[1],p[2]-v[2]));const reach=state.length*.022;return state.length*(.00055+.00055*Math.exp(-distance*distance/(reach*reach)))}function surface(p,inner){const dir=sub(p,center);let lo=0,hi=1.2;for(let k=0;k<(draft?14:22);k++){const mid=(lo+hi)/2,q=center.map((x,i)=>x+mid*dir[i]),v=values(q,inner),max=Math.max(...v),r=localRadius(q),value=max+r*Math.log(v.reduce((sum,x)=>sum+Math.exp((x-max)/r),0));if(value>0)hi=mid;else lo=mid}return center.map((x,i)=>x+dir[i]*(lo+hi)/2)}const vertices=[],faces=[],N=draft?8:40;function face(v,id,inner=false,rim=false){let normal=unit(cross(sub(vertices[v[1]],vertices[v[0]]),sub(vertices[v[2]],vertices[v[0]])));faces.push({v,id:planes[id].logical??id,inner,rim,normal,snRegion:planes[id].region})}for(const t of triangles){const maps=[new Map(),new Map()];for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){const weights=[N-i-j,i,j].map(x=>(1-Math.cos(Math.PI*x/N))/2),total=weights.reduce((a,b)=>a+b,0);const p=[0,1,2].map(k=>t.v.reduce((sum,index,q)=>sum+corners[index][k]*weights[q]/total,0));for(let inner=0;inner<2;inner++){maps[inner].set(i+','+j,vertices.length);vertices.push(surface(p,inner))}}for(let i=0;i<N;i++)for(let j=0;j<N-i;j++)for(let inner=0;inner<2;inner++){const m=maps[inner],a=m.get(i+','+j),b=m.get((i+1)+','+j),c=m.get(i+','+(j+1));face(inner?[a,c,b]:[a,b,c],t.id,!!inner);if(i+j<N-1){const d=m.get((i+1)+','+(j+1));face(inner?[b,c,d]:[b,d,c],t.id,!!inner)}}const edgeDomains=[[[0,1],k=>[k,0]],[[0,2],k=>[0,k]],[[1,2],k=>[k,N-k]]];for(const [edge,domain] of edgeDomains){if(!edge.every(i=>Math.abs(corners[t.v[i]][2])<.0001))continue;for(let k=0;k<N;k++){const akey=domain(k).join(','),bkey=domain(k+1).join(','),a=maps[0].get(akey),b=maps[0].get(bkey),c=maps[1].get(akey),d=maps[1].get(bkey);face([a,c,b],t.id,false,true);face([b,c,d],t.id,false,true)}}}const normals=vertices.map((p,index)=>{const inner=index%2===1,v=values(p,inner),max=Math.max(...v),r=localRadius(p),weights=v.map(x=>Math.exp((x-max)/r));const normal=unit([0,1,2].map(k=>planes.reduce((sum,q,i)=>sum+q.n[k]*weights[i],0)));return inner?normal.map(x=>-x):normal});buildSourceShell.key=cacheKey;buildSourceShell.data={vertices,faces,normals};return buildSourceShell.data}

if(!sessionStorage.getItem('matter-sn-introduced-v1')){sessionStorage.setItem('matter-sn-introduced-v1','1');$('#geometrySelect').value='sn-polyhedron';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

function snPairEnabled(p=state){return isSN(p)&&!!p.snPair}
function displayPresetName(p){if(isPE(p)&&/^PE-/.test(p.presetName||''))return p.presetName.replace('PE-','PE')+'L';if(isAE(p))return ({"AE-12":"AE1","AE-1":"AE1L","AE-2":"AE1R","AE-34":"AE2","AE-3":"AE2L","AE-4":"AE2R"})[p.presetName]||p.presetName;return isSN(p)?SN_MODEL_ALIASES[p.presetName]||p.presetName:p.presetName}
restorePresetSelection();updateGeometryUI();sync();

function buildSNShell(){return buildSourceShell()}
if(!sessionStorage.getItem('matter-ar-introduced-v1')){sessionStorage.setItem('matter-ar-introduced-v1','1');$('#geometrySelect').value='ar-ridge';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

function arSlopeValue(p=state){if(Number.isFinite(p.arSlope))return p.arSlope;const profile=AR_PROFILES[p.arProfile]||AR_PROFILES['AR-1'];return Math.atan2(p.height,profile.vertices[4][1]*p.depth)*180/Math.PI}
function syncARSlope(){if(!isAR())return;if(isAE()){syncAESlope();return}const minimum=Math.min(89.9,Math.ceil((Math.atan2(state.height,state.depth)*180/Math.PI+.2)*10)/10);state.arSlope=Math.max(minimum,Math.min(90,arSlopeValue(state)));if($('#arSlope')){$('#arSlope').min=minimum;$('#arSlopeNumber').min=minimum;$('#arSlope').value=state.arSlope;$('#arSlopeNumber').value=Number(state.arSlope.toFixed(2));$('#arSlope').title='保持高度和进深不变，通过移动脊线调节侧面倾角；范围 '+minimum+'°–90°'}}
function setupARSlopeControl(){const c=document.createElement('div');c.className='control arSlopeControl';c.hidden=!isAR();c.innerHTML='<label for="arSlope">侧坡倾角<span class="numberWrap"><input id="arSlopeNumber" type="number" min="1" max="90" step=".1" value="60" aria-label="侧坡倾角数值">°</span><small class="englishLabel">Side Slope Angle</small></label><input id="arSlope" type="range" min="1" max="90" step=".1" value="60" aria-label="侧坡倾角">';$('#controls').append(c);['arSlope','arSlopeNumber'].forEach(id=>{const field=$('#'+id);field.oninput=e=>{if(field.value==='')return;const n=Number(field.value);if(!Number.isFinite(n))return;state.arSlope=Math.max(Number(field.min),Math.min(90,n));if(field.type==='range')sync();else{$('#arSlope').value=state.arSlope;draw()}};field.onchange=sync});syncARSlope()}
setupARSlopeControl();
if(isAR()&&!sessionStorage.getItem('matter-ar-orange-default-v1')){sessionStorage.setItem('matter-ar-orange-default-v1','1');state.snColors??=regionalDefaults();state.snColors.edge='#de5307';if(state.snMode!=='two-tone')state.faces.forEach(f=>f.color='#de5307');state.color=state.snMode==='two-tone'?(state.snColors[snRegion]||state.snColors.top):'#de5307'}
sync();

if(isAR()&&!sessionStorage.getItem('matter-ar-default-2-v1')){sessionStorage.setItem('matter-ar-default-2-v1','1');Object.assign(state,AR_STANDARD_PRESETS['AR-2']);state.presetName='AR-2';state.equilateralBase=false;restorePresetSelection();updateGeometryUI();sync()}

window.addEventListener('load',()=>{if(window.innerWidth>900)requestAnimationFrame(()=>{window.scrollTo(0,0)})});

if(!sessionStorage.getItem('matter-pe-introduced-v1')){sessionStorage.setItem('matter-pe-introduced-v1','1');$('#geometrySelect').value='pe-ridge';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

if(isPE()&&!sessionStorage.getItem('matter-pe-green-heights-v1')){sessionStorage.setItem('matter-pe-green-heights-v1','1');const name=setupPresetModels.selection;if(PE_STANDARD_PRESETS[name])state.height=PE_STANDARD_PRESETS[name].height;state.snColors??=regionalDefaults();state.snColors.top='#008f39';state.color=state.snColors[snRegion]||state.snColors.top;const view=defaultPerspective();yaw=view.yaw;pitch=view.pitch;zoom=1;sync()}

if(!sessionStorage.getItem('matter-ri-introduced-v1')){sessionStorage.setItem('matter-ri-introduced-v1','1');$('#geometrySelect').value='ri-volume';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

function insetRIRidge(vertices,amount=.28,shoulder=.6){const back=Math.max(...vertices.filter(p=>Math.abs(p[2])<.00001).map(p=>p[1])),peak=vertices.reduce((a,b)=>a[2]>b[2]?a:b),shear=(back-peak[1])*amount/Math.max(peak[2],.0001);const result=vertices.map(p=>[p[0],p[1]+p[2]*shear,p[2]]);for(const id of [5,7])result[id]=result[6].map((v,k)=>v+(result[id][k]-v)*shoulder);return result}
if(isRI()){state.riInset??=.28;sync()}

if(isRI()&&!sessionStorage.getItem('matter-ri-inset-28-v1')){sessionStorage.setItem('matter-ri-inset-28-v1','1');state.riInset=.28;sync()}

if(isRI()){state.riShoulder??=.6;sync()}

function symmetrizeRIVertices(vertices){const out=vertices.map(p=>[...p]);for(const [a,b] of [[0,1],[2,4],[5,7]]){const span=Math.abs(out[a][0]-out[b][0])/2,y=(out[a][1]+out[b][1])/2,z=(out[a][2]+out[b][2])/2;const sign=out[a][0]<=out[b][0]?-1:1;out[a]=[sign*span,y,z];out[b]=[-sign*span,y,z]}out[3][0]=0;out[6][0]=0;return out}
if(isRI()&&!sessionStorage.getItem('matter-ri-symmetric-20-v1')){sessionStorage.setItem('matter-ri-symmetric-20-v1','1');if(state.riProfile==='RI-1')state.height=20;yaw=0;pitch=80*Math.PI/180;sync()}

if(isRI()&&!sessionStorage.getItem('matter-ri-single-grey-v1')){sessionStorage.setItem('matter-ri-single-grey-v1','1');if(state.riProfile!=='RI-1'){Object.assign(state,RI_STANDARD_PRESETS['RI-1']);setupPresetModels.selection='RI-1'}state.snMode='face';state.faces=Array.from({length:6},()=>({color:'#8a9597',finish:'sand',wood:false}));state.color='#8a9597';selectedFace=0;restorePresetSelection();updateGeometryUI();sync()}
const quadEdit={selected:0,drag:null,frame:null};
function quadBounds(points){const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);return {minX,maxX,minY,maxY,cx:(minX+maxX)/2,cy:(minY+maxY)/2,width:maxX-minX,depth:maxY-minY}}
function quadValid(points){if(!Array.isArray(points)||points.length!==4||points.some(p=>p.length!==2||p.some(x=>!Number.isFinite(x))))return false;const b=quadBounds(points);if(b.width<10||b.depth<10||b.width>400||b.depth>400)return false;let sign=0,area=0;for(let i=0;i<4;i++){const a=points[i],b=points[(i+1)%4],c=points[(i+2)%4],cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cross)<1||Math.hypot(a[0]-b[0],a[1]-b[1])<5)return false;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross);area+=a[0]*b[1]-b[0]*a[1]}return Math.abs(area)>200}
function quadFingerprint(p){const points=p.quadPoints||QUAD_STANDARD_PRESETS['Q1'].quadPoints,b=quadBounds(points);return points.map(v=>[Number((v[0]-b.cx).toFixed(4)),Number((v[1]-b.cy).toFixed(4))])}
function quadCenterPercent(p){const points=p.quadPoints||QUAD_STANDARD_PRESETS['Q1'].quadPoints,b=quadBounds(points);let a=0,x=0,y=0;for(let i=0;i<4;i++){const q=points[i],r=points[(i+1)%4],cross=q[0]*r[1]-r[0]*q[1];a+=cross;x+=(q[0]+r[0])*cross;y+=(q[1]+r[1])*cross}x/=3*a;y/=3*a;return {x:(x-b.minX)/b.width*100,y:(y-b.minY)/b.depth*100}}
function syncQuadDimensions(){if(!isFreeQuad())return;if(quadValid(state.quadPoints)){const [ox,oy]=state.quadPoints[0];state.quadPoints=state.quadPoints.map(p=>[p[0]-ox,p[1]-oy])}if(!quadValid(state.quadPoints))state.quadPoints=JSON.parse(JSON.stringify(QUAD_STANDARD_PRESETS['Q1'].quadPoints));const b=quadBounds(state.quadPoints),width=Math.max(10,Math.min(400,state.length)),depth=Math.max(10,Math.min(400,state.depth));if(Math.abs(width-b.width)>.00001||Math.abs(depth-b.depth)>.00001)state.quadPoints=state.quadPoints.map(p=>[b.cx+(p[0]-b.cx)*width/b.width,b.cy+(p[1]-b.cy)*depth/b.depth]);const [originX,originY]=state.quadPoints[0];state.quadPoints=state.quadPoints.map(p=>[p[0]-originX,p[1]-originY]);const actual=quadBounds(state.quadPoints);state.length=actual.width;state.depth=actual.depth;state.equilateralBase=false;for(const id of ['length','lengthNumber','depth','depthNumber'])if($('#'+id)){$('#'+id).min=10;$('#'+id).max=400}const ratio=actual.depth/actual.width;for(const id of ['length','lengthNumber']){$('#'+id).min=Math.max(10,10/ratio);$('#'+id).max=Math.min(400,400/ratio)}}
function setQuadPoint(index,point){if(index===0)return false;const next=state.quadPoints.map(p=>[...p]);next[index]=point;if(!quadValid(next))return false;state.quadPoints=next;const b=quadBounds(next);state.length=b.width;state.depth=b.depth;sync();return true}
function renderQuadEditor(){const svg=$('#quadBaseSvg');if(!svg||!isFreeQuad())return;const b=quadBounds(state.quadPoints),frame=quadEdit.drag?quadEdit.frame:{cx:b.cx,cy:b.cy,scale:Math.min(152/Math.max(b.width,1),108/Math.max(b.depth,1))};quadEdit.frame=frame;const project=p=>[88+(p[0]-frame.cx)*frame.scale,66-(p[1]-frame.cy)*frame.scale];let content='<defs><pattern id="quadGrid" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M 11 0 L 0 0 0 11" fill="none" stroke="#435237" stroke-width=".4"/></pattern></defs><rect x="0" y="0" width="176" height="132" fill="url(#quadGrid)"/><path class="quadMajorGrid" d="M 0 0 H 176 M 0 44 H 176 M 0 88 H 176 M 0 132 H 176 M 0 0 V 132 M 44 0 V 132 M 88 0 V 132 M 132 0 V 132 M 176 0 V 132" fill="none"/>';content+='<polygon points="'+state.quadPoints.map(p=>project(p).join(',')).join(' ')+'" fill="#c7f52d18" stroke="#c7f52d" stroke-width="1.5"/>';state.quadPoints.forEach((p,i)=>{const [x,y]=project(p);content+='<g><circle data-corner="'+i+'" cx="'+x+'" cy="'+y+'" r="5" fill="'+(i===quadEdit.selected?'#c7f52d':'#e5eadc')+'" stroke="#17200c" stroke-width="1.5" tabindex="0" role="button" aria-label="底角 P'+(i+1)+'，可拖动或方向键移动"/><text x="'+Math.max(10,Math.min(165,x+(x<88?10:-11)))+'" y="'+Math.max(10,Math.min(125,y+(y<66?13:-10)))+'" text-anchor="middle" fill="#f6f8ef" font-size="9" pointer-events="none">P'+(i+1)+'</text></g>'});const apex=[b.minX+b.width*state.apexX/100,b.minY+b.depth*state.apex/100],[ax,ay]=project(apex);content+='<path d="M '+(ax-4)+' '+ay+' H '+(ax+4)+' M '+ax+' '+(ay-4)+' V '+(ay+4)+'" stroke="#ffb65b" stroke-width="1.5"/><text x="'+(ax+6)+'" y="'+(ay-5)+'" fill="#ffb65b" font-size="8">V</text>';document.querySelectorAll('[data-quad-reference]').forEach(b=>{const active=parameterMatches(QUAD_STANDARD_PRESETS[b.dataset.quadReference]);b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});[1,2,3].forEach(i=>{const input=$('#quadDistance'+i);if(input)input.value=Number(Math.hypot(...state.quadPoints[i]).toFixed(2))});svg.innerHTML=content;const origin=svg.querySelector('[data-corner="0"]');if(origin){origin.removeAttribute('data-corner');origin.removeAttribute('tabindex');origin.setAttribute('aria-label','P1 固定原点（0，0）');origin.style.cursor='default'}for(const id of ['quadX','quadY']){$('#'+id).readOnly=quadEdit.selected===0;$('#'+id).title=quadEdit.selected===0?'P1 固定原点（0，0）':''}$('#quadSelected').textContent='P'+(quadEdit.selected+1);for(const [id,axis] of [['quadX',0],['quadY',1]])if(document.activeElement!==$('#'+id))$('#'+id).value=Number(state.quadPoints[quadEdit.selected][axis].toFixed(2));document.querySelectorAll('[data-quad-corner]').forEach(button=>button.classList.toggle('selected',Number(button.dataset.quadCorner)===quadEdit.selected));document.querySelectorAll('[data-quad-tab]').forEach(button=>{const active=(button.dataset.quadTab==='base')===$('.viewer').classList.contains('quadBaseMode');button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active)})}
function setupQuadBaseEditor(){const sidebar=$('.previewSidebar'),tabs=document.createElement('div');tabs.id='quadEditorTabs';tabs.hidden=!isFreeQuad();tabs.innerHTML='<button type="button" data-quad-tab="view">视角 <small>Views</small></button><button type="button" data-quad-tab="base">底面 <small>Base</small></button>';sidebar.prepend(tabs);tabs.querySelectorAll('button').forEach(button=>button.onclick=()=>{$('.viewer').classList.toggle('quadBaseMode',button.dataset.quadTab==='base');draw()});const panel=document.createElement('div');panel.id='quadBaseEditor';panel.hidden=!isFreeQuad();panel.innerHTML='<div class="quadEditorHeading">底面四角 <small>Base Corners · cm</small></div><svg id="quadBaseSvg" viewBox="0 0 176 132" aria-label="拖动四个底角调整凸四边形底面"></svg><div class="quadCornerChoices">'+[0,1,2,3].map(i=>'<button type="button" data-quad-corner="'+i+'">P'+(i+1)+'</button>').join('')+'</div><div class="quadCoordinates"><strong id="quadSelected">P1</strong><label>X <input id="quadX" type="number" step=".1" aria-label="所选底角X坐标"></label><label>Y <input id="quadY" type="number" step=".1" aria-label="所选底角Y坐标"></label></div><div class="quadBasePresets"><button type="button" data-quad-base="trapezoid">对称梯形</button><button type="button" data-quad-base="right-trapezoid">直角梯形</button><button type="button" data-quad-base="slanted-trapezoid">斜梯形</button></div><p>距离均以 P1 为起点 · 拖动调整方向</p>';sidebar.append(panel);const refs=document.createElement('div');refs.className='quadReferenceStyles';refs.innerHTML='<strong>常用型号 <small>Models</small></strong>'+[['Q1','Q1'],['Q2','Q2'],['Q3','Q3'],['Q4','Q4'],['Q5','Q5']].map(([id,name])=>'<button type="button" data-quad-reference="'+id+'">'+name+'</button>').join('');panel.append(refs);refs.querySelectorAll('button').forEach(button=>button.onclick=()=>{const id=button.dataset.quadReference;Object.assign(state,JSON.parse(JSON.stringify(QUAD_STANDARD_PRESETS[id])));state.presetName=id;setupPresetModels.selection=id;sync()});panel.querySelector('.quadCoordinates').style.display='none';const distances=document.createElement('div');distances.className='quadDistances';distances.innerHTML=[1,2,3].map(i=>'<label>P1–P'+(i+1)+' <span><input type="number" min="5" step=".1" id="quadDistance'+i+'" aria-label="P1到P'+(i+1)+'的距离"> cm</span></label>').join('');panel.querySelector('.quadCoordinates').after(distances);[1,2,3].forEach(i=>{$('#quadDistance'+i).onchange=e=>{const length=Number(e.target.value),p=state.quadPoints[i],r=Math.hypot(...p);quadEdit.selected=i;if(!Number.isFinite(length)||length<5||!setQuadPoint(i,p.map(v=>v*length/r))){toast('此长度无法保持有效的四边形');renderQuadEditor()}}});panel.querySelectorAll('[data-quad-corner]').forEach(button=>button.onclick=()=>{quadEdit.selected=Number(button.dataset.quadCorner);renderQuadEditor()});for(const id of ['quadX','quadY'])$('#'+id).onchange=()=>{const x=Number($('#quadX').value),y=Number($('#quadY').value);if(!setQuadPoint(quadEdit.selected,[x,y])){toast('底面需保持凸四边形，已保留上一个位置');$('#quadX').value=Number(state.quadPoints[quadEdit.selected][0].toFixed(2));$('#quadY').value=Number(state.quadPoints[quadEdit.selected][1].toFixed(2))}};panel.querySelectorAll('[data-quad-base]').forEach(button=>button.onclick=()=>{const w=state.length,d=state.depth;state.quadPoints=button.dataset.quadBase==='right-trapezoid'?[[0,0],[w,0],[w*.55,d],[0,d]]:button.dataset.quadBase==='slanted-trapezoid'?[[0,0],[w*.8,0],[w,d],[w*.45,d]]:[[0,0],[w,0],[w*.75,d],[w*.25,d]];sync()});const svg=$('#quadBaseSvg');svg.onpointerdown=e=>{const point=e.target.closest('[data-corner]');if(!point)return;quadEdit.selected=Number(point.dataset.corner);quadEdit.drag=e.pointerId;svg.setPointerCapture(e.pointerId);e.preventDefault();renderQuadEditor()};svg.onpointermove=e=>{if(quadEdit.drag!==e.pointerId)return;const cursor=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),frame=quadEdit.frame;setQuadPoint(quadEdit.selected,[frame.cx+(cursor.x-88)/frame.scale,frame.cy-(cursor.y-66)/frame.scale])};const stop=e=>{if(quadEdit.drag!==e.pointerId)return;quadEdit.drag=null;renderQuadEditor()};svg.onpointerup=stop;svg.onpointercancel=stop;svg.onkeydown=e=>{const target=e.target.closest('[data-corner]');if(!target||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();quadEdit.selected=Number(target.dataset.corner);const p=[...state.quadPoints[quadEdit.selected]],step=e.shiftKey?5:1;p[0]+=(e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0);p[1]+=(e.key==='ArrowUp'?step:e.key==='ArrowDown'?-step:0);setQuadPoint(quadEdit.selected,p)};renderQuadEditor()}

setupQuadBaseEditor();if(!sessionStorage.getItem('matter-free-quad-introduced-v1')){sessionStorage.setItem('matter-free-quad-introduced-v1','1');$('#geometrySelect').value='free-quad-pyramid';$('#geometrySelect').onchange({target:$('#geometrySelect')});$('.viewer').classList.add('quadBaseMode');renderQuadEditor()}

if(!sessionStorage.getItem('matter-quad-photo-preset-v1')){sessionStorage.setItem('matter-quad-photo-preset-v1','1');if(!isFreeQuad()){$('#geometrySelect').value='free-quad-pyramid';$('#geometrySelect').onchange({target:$('#geometrySelect')})}Object.assign(state,JSON.parse(JSON.stringify(QUAD_STANDARD_PRESETS['Q1'])));state.presetName='Q-2';setupPresetModels.selection='Q-2';updateGeometryUI();sync()}

if(isFreeQuad()){const legacyNames={'Q-2':'Q1','Q-3':'Q2','Q-4':'Q3','Q-5':'Q4','Q-6':'Q5'};if(legacyNames[state.presetName])state.presetName=legacyNames[state.presetName];restorePresetSelection();updateGeometryUI();sync()}

if(isFreeQuad()){$('.viewer').classList.add('quadBaseMode');draw()}

function ftComponentState(p,c){return {...p,ftTopShapes:undefined,ftTopCenters:undefined,ftTopSize:undefined,apex:c.name==='FT-3'?FT_PROFILES['FT-3'].vertices[5][1]*100:0,apexX:c.name==='FT-3'?FT_PROFILES['FT-3'].vertices[5][0]*100:50,ftBasePoints:p.ftBases?.[c.name]||ftBaseDefaults(c.name),ftSet:false,ftProfile:c.name,length:c.size[0]*p.length/FT_GROUP_SIZE[0],depth:c.size[1]*p.depth/FT_GROUP_SIZE[1],height:c.size[2]*p.height/FT_GROUP_SIZE[2]}}
function ftSetCorners(p){return FT_COMPONENTS.flatMap(c=>{const q=ftComponentState(p,c),profile=FT_PROFILES[c.name];return ftModelVertices(q).map(v=>[v[0]+c.center[0]*p.length/FT_GROUP_SIZE[0],v[1]+c.center[1]*p.depth/FT_GROUP_SIZE[1],v[2]])})}
function buildFTSetShell(){const key=JSON.stringify([state.length,state.depth,state.height,state.thickness,state.ftBases,ftDragging()]);if(buildFTSetShell.key===key)return buildFTSetShell.data;const original=state,vertices=[],normals=[],faces=[];try{FT_COMPONENTS.forEach((c,component)=>{state=ftComponentState(original,c);const shell=buildSourceShell(),offset=vertices.length,x=c.center[0]*original.length/FT_GROUP_SIZE[0],y=c.center[1]*original.depth/FT_GROUP_SIZE[1];vertices.push(...shell.vertices.map(v=>[v[0]+x,v[1]+y,v[2]]));normals.push(...shell.normals.map(n=>[...n]));faces.push(...shell.faces.map(f=>({...f,v:f.v.map(i=>i+offset),component})))})}finally{state=original}buildFTSetShell.key=key;return buildFTSetShell.data={vertices,normals,faces}}
if(!sessionStorage.getItem('matter-ft-introduced-v1')){sessionStorage.setItem('matter-ft-introduced-v1','1');$('#geometrySelect').value='ft-volume';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

function ftBaseDefaults(profile='FT-1'){return FT_PROFILES[profile].vertices.slice(0,5).map(v=>v.slice(0,2))}
function ftBaseFingerprint(p){return (p.ftBasePoints||ftBaseDefaults(p.ftSet?'FT-1':p.ftProfile||'FT-1')).map(v=>v.map(x=>Number(x.toFixed(5))))}
function ftCross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function ftDot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function ftIntersection(a,b,c){const bc=ftCross(b.n,c.n),ca=ftCross(c.n,a.n),ab=ftCross(a.n,b.n),det=ftDot(a.n,bc);if(Math.abs(det)<1e-8)return null;return bc.map((v,k)=>(v*a.d+ca[k]*b.d+ab[k]*c.d)/det)}
function ftDeformedVertices(p){const profile=FT_PROFILES[p.ftProfile||'FT-1'],old=profile.vertices,base=p.ftBasePoints||p.ftBases?.[p.ftProfile]||ftBaseDefaults(p.ftProfile||'FT-1');if(old.length!==6&&p.ftTopShapes?.[p.ftProfile])return ftFreeFaceVertices(p);if(old.length!==6&&p.ftTopSize!=null)return ftTaperVertices(p);if(old.length===6){const center=base.reduce((s,v)=>s.map((x,k)=>x+v[k]/5),[0,0]),oldCenter=old.slice(0,5).reduce((s,v)=>s.map((x,k)=>x+v[k]/5),[0,0]);const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]),minX=Math.min(...xs),minY=Math.min(...ys);return [...base.map(v=>[...v,0]),[minX+(Math.max(...xs)-minX)*(p.apexX??old[5][0]*100)/100,minY+(Math.max(...ys)-minY)*(p.apex??old[5][1]*100)/100,1]]}const topIds=[7,6,5,9,8],u=old[6].map((v,k)=>v-old[5][k]),v=old[7].map((v,k)=>v-old[5][k]),n=ftCross(u,v),top={n,d:ftDot(n,old[5])},sides=[];for(let i=0;i<5;i++){const j=(i+1)%5,a=old[i],b=old[j],t=old[topIds[i]],normal=ftCross(b.map((x,k)=>x-a[k]),t.map((x,k)=>x-a[k])),len=Math.hypot(normal[0],normal[1]),dx=base[j][0]-base[i][0],dy=base[j][1]-base[i][1],r=Math.hypot(dx,dy),out=[dy/r,-dx/r];if(ftDot(out,normal.slice(0,2))<0)out.forEach((_,k)=>out[k]*=-1);sides.push({n:[...out,normal[2]/len],d:ftDot(out,base[i])})}const result=base.map(v=>[...v,0]);for(let i=0;i<5;i++){const q=ftIntersection(top,sides[(i+4)%5],sides[i]);if(!q||q.some(x=>!Number.isFinite(x)))return null;result[topIds[i]]=q}return result}
function ftBaseValid(base,profileName){if(!Array.isArray(base)||base.length!==5||base.some(v=>v.length!==2||v.some(x=>!Number.isFinite(x))))return false;let sign=0;for(let i=0;i<5;i++){const a=base[i],b=base[(i+1)%5],c=base[(i+2)%5],cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cross)<.005||Math.hypot(a[0]-b[0],a[1]-b[1])<.06)return false;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross)}for(const name of (profileName?[profileName]:Object.keys(FT_PROFILES))){const p={ftProfile:name,ftBasePoints:base},vertices=ftDeformedVertices(p);if(!vertices||vertices.some(v=>v[2]<-.001||v[2]>1.7))return false;const center=vertices.reduce((s,v)=>s.map((x,k)=>x+v[k]/vertices.length),[0,0,0]);for(const t of FT_PROFILES[name].triangles){const a=vertices[t.v[0]],u=vertices[t.v[1]].map((x,k)=>x-a[k]),v=vertices[t.v[2]].map((x,k)=>x-a[k]);let n=ftCross(u,v),d=ftDot(n,a),length=Math.hypot(...n);if(length<1e-7)return false;if(ftDot(n,center)>d){n=n.map(x=>-x);d=-d}if(vertices.some(q=>ftDot(n,q)-d>.0001*length))return false}}return true}
function ftModelVertices(p){const points=ftDeformedVertices(p)||FT_PROFILES[p.ftProfile||'FT-1'].vertices;const top=Math.max(...points.map(v=>v[2]));return points.map(v=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,v[2]*p.height/top])}
function ftEditorProfile(){return ftIsApex()?'FT-3':renderFTEditor.edit?.profile||'FT-1'}
function ftEditorDimensions(){if(ftIsApex())return state;const c=FT_COMPONENTS.find(c=>c.name===ftEditorProfile());return ftComponentState(state,c)}
function setFTBasePoint(index,point){const bases=ftBaseCandidate(index,point);if(!bases)return false;state.ftBases=bases;sync();return true}

function renderFTEditor(){const svg=$('#ftBaseSvg');if(!svg||!isFT())return;if(!ftIsApex()){renderFTAssembly();renderFTCornerLabels();return}const edit=renderFTEditor.edit||(renderFTEditor.edit={selected:1,drag:null,profile:'FT-3'});edit.profile='FT-3';const points=state.ftBases?.[edit.profile]||ftBaseDefaults(edit.profile),dims=ftEditorDimensions();const project=p=>[22+p[0]*156,130-p[1]*108];svg.innerHTML='<defs><pattern id="ftGrid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 H 0 V 12" fill="none" stroke="#94a18b" stroke-width=".7"/></pattern></defs><rect width="200" height="150" fill="url(#ftGrid)"/><polygon points="'+points.map(p=>project(p).join(',')).join(' ')+'" fill="#71865e20" stroke="#617953" stroke-width="1.7"/>'+points.map((p,i)=>{const [x,y]=project(p);return (i?'<circle data-ft-corner="'+i+'" cx="'+x+'" cy="'+y+'" r="17" fill="transparent" stroke="none" pointer-events="all"/>':'')+'<circle '+(i?'data-ft-corner="'+i+'"':'')+' cx="'+x+'" cy="'+y+'" r="6.5" fill="'+(i===edit.selected?'#71865e':'#f7f6f0')+'" stroke="#4c6345" stroke-width="1.5"/><text x="'+(x<100?x+8:x-16)+'" y="'+(y<75?y+15:y-9)+'" fill="#334831" pointer-events="none" font-size="11">P'+(i+1)+'</text>'}).join('');[1,2,3,4].forEach(i=>{const input=$('#ftDistance'+i),dx=(points[i][0]-points[0][0])*dims.length,dy=(points[i][1]-points[0][1])*dims.depth;if(input&&document.activeElement!==input)input.value=Number(Math.hypot(dx,dy).toFixed(2))});document.querySelectorAll('[data-ft-tab]').forEach(b=>{const active=(b.dataset.ftTab==='base')===$('.viewer').classList.contains('ftBaseMode');b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});document.querySelectorAll('[data-ft-profile]').forEach(b=>b.classList.toggle('selected',b.dataset.ftProfile===edit.profile));const linked=state.ftBaseLink!==false;$('#ftLinkBase').classList.toggle('selected',linked);$('#ftLinkBase').setAttribute('aria-pressed',linked);renderFTAssembly();renderFTCornerLabels()}
function renderFTAssembly(){
  const svg=$('#ftAssemblySvg');if(!svg||!isFT())return;
  const viewer=$('.viewer').getBoundingClientRect(),badge=$('#modelDimensionBadge').getBoundingClientRect();
  const sidebar=$('.previewSidebar').getBoundingClientRect();Object.assign($('#ftAssembly').style,{bottom:'auto',top:'8px',right:'auto',left:Math.max(12,sidebar.right-viewer.left+14)+'px'});
  let stackZ=0,center=[0,0];
  const pieces=FT_COMPONENTS.map((c,index)=>{
    const p=ftComponentState(state,c),vertices=ftModelVertices(p);
    const points=vertices.map(v=>[v[0]+center[0],v[1]+center[1],v[2]+stackZ]);
    const faces=vertices.length===6?Array.from({length:5},(_,i)=>[i,(i+1)%5,5]):[
      [7,6,5,9,8],...Array.from({length:5},(_,i)=>{
        const ring=[7,6,5,9,8];return [i,(i+1)%5,ring[(i+1)%5],ring[i]];
      })
    ];
    const top=vertices.filter(v=>v[2]>.001);
    center=center.map((x,k)=>x+top.reduce((sum,v)=>sum+v[k],0)/top.length);
    stackZ+=Math.max(...vertices.map(v=>v[2]))+state.height*.12;
    return {points,faces,index};
  });
  const span=Math.max(state.length,state.depth,stackZ),distance=span*4.5;
  const elevation=24*Math.PI/180,azimuth=27*Math.PI/180;
  const direction=[Math.sin(azimuth)*Math.cos(elevation),Math.cos(azimuth)*Math.cos(elevation),Math.sin(elevation)];
  const camera=direction.map(v=>v*distance);
  const forward=v=>ftDot(v,direction);
  const project3=v=>{
    const x=v[0]*Math.cos(azimuth)-v[1]*Math.sin(azimuth);
    const depth=v[0]*Math.sin(azimuth)+v[1]*Math.cos(azimuth);
    const vertical=v[2]*Math.cos(elevation)-depth*Math.sin(elevation);
    const perspective=distance/(distance-forward(v));return [x*perspective,-vertical*perspective];
  };
  pieces.forEach(p=>p.projected=p.points.map(project3));
  const all=pieces.flatMap(p=>p.projected),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const minX=Math.min(...xs),minY=Math.min(...ys),width=Math.max(...xs)-minX,height=Math.max(...ys)-minY;
  const scale=Math.min(118/width,100/height),ox=7+(118-width*scale)/2,oy=8+(100-height*scale)/2;
  const project=p=>[ox+(p[0]-minX)*scale,oy+(p[1]-minY)*scale],polygons=[];
  for(const piece of pieces){
    const center=piece.points.reduce((sum,p)=>sum.map((x,k)=>x+p[k]/piece.points.length),[0,0,0]);
    for(const face of piece.faces){
      const a=piece.points[face[0]],u=piece.points[face[1]].map((x,k)=>x-a[k]),v=piece.points[face[2]].map((x,k)=>x-a[k]);
      let n=ftCross(u,v),length=Math.hypot(...n);n=n.map(x=>x/length);
      const faceCenter=face.reduce((sum,i)=>sum.map((x,k)=>x+piece.points[i][k]/face.length),[0,0,0]);
      if(ftDot(n,center.map((x,k)=>x-faceCenter[k]))>0)n=n.map(x=>-x);
      if(ftDot(n,camera.map((x,k)=>x-faceCenter[k]))<=0)continue;
      const tone=[211,225,238][piece.index]+Math.round(Math.max(0,n[2])*10);
      const fill='rgb('+tone+','+(tone+3)+','+(tone-2)+')';
      polygons.push({depth:forward(faceCenter),markup:'<polygon points="'+face.map(i=>project(piece.projected[i]).join(',')).join(' ')+'" fill="'+fill+'" stroke="#7c8975" stroke-width=".85" stroke-linejoin="round"/>'});
    }
  }
  polygons.sort((a,b)=>a.depth-b.depth);
  const labels=pieces.map((piece,i)=>{
    const candidates=piece.projected.map(project),anchor=candidates.reduce((a,b)=>b[0]>a[0]?b:a);
    const y=[96,58,21][i];
    return '<path d="M '+anchor.join(' ')+' L 132 '+y+' H 136" fill="none" stroke="#9aa58f" stroke-width=".65"/><text x="139" y="'+(y+3)+'" font-size="10" font-weight="550" fill="#40513a">FT-'+(i+1)+'</text>';
  }).join('');
  svg.setAttribute('viewBox','0 0 180 120');
  svg.innerHTML=polygons.map(p=>p.markup).join('')+labels;
  svg.setAttribute('aria-label','FT三件浅灰色实体叠放侧透视图，隐藏背面棱线，标注FT-1、FT-2和FT-3');
}

function setupFTBaseEditor(){const sidebar=$('.previewSidebar'),tabs=document.createElement('div');tabs.id='ftEditorTabs';tabs.innerHTML='<button data-ft-tab="view">视角 <small>Views</small></button><button data-ft-tab="base">底面 <small>Base</small></button>';sidebar.prepend(tabs);tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('.viewer').classList.toggle('ftBaseMode',b.dataset.ftTab==='base');if(b.dataset.ftTab==='base'){yaw=0;pitch=65*Math.PI/180;zoom=1}draw()});const panel=document.createElement('section');panel.id='ftBaseEditor';panel.innerHTML='<strong>底面形状 <small>Base Shape · cm</small></strong><div class="ftProfileTabs"><button data-ft-profile="FT-1">FT-1</button><button data-ft-profile="FT-2">FT-2</button><button data-ft-profile="FT-3">FT-3</button><button id="ftLinkBase" aria-pressed="true">联动编辑</button></div><svg id="ftBaseSvg" viewBox="0 0 200 150" aria-label="拖动P2到P5调整当前FT底面"></svg><div class="ftDistances">'+[1,2,3,4].map(i=>'<label>P1–P'+(i+1)+' <span><input id="ftDistance'+i+'" type="number" min="10" step=".1" aria-label="FT底角P1到P'+(i+1)+'的距离"> cm</span></label>').join('')+'</div><div class="ftEditorActions"><span>P1 固定 · 拖动 P2–P5</span><button id="ftBaseReset">恢复底面</button></div>';sidebar.append(panel);panel.querySelectorAll('[data-ft-profile]').forEach(b=>b.onclick=()=>{renderFTEditor.edit.profile=b.dataset.ftProfile;renderFTEditor()});$('#ftLinkBase').onclick=()=>{state.ftBaseLink=state.ftBaseLink===false;renderFTEditor()};const inset=document.createElement('div');inset.id='ftAssembly';inset.innerHTML='<strong>组合示意 <small>Assembly</small></strong><svg id="ftAssemblySvg" viewBox="0 0 180 95" aria-label="FT三件紧凑拼放示意图"></svg>';$('.viewer').append(inset);const labels=document.createElementNS('http://www.w3.org/2000/svg','svg');labels.id='ftCornerLabels';labels.setAttribute('aria-label','当前FT底面五个角在三维预览中的对应位置');$('.viewer').append(labels);const svg=$('#ftBaseSvg');setupFTDragHandlers(svg);[1,2,3,4].forEach(i=>$('#ftDistance'+i).onchange=e=>{const base=state.ftBases?.[ftEditorProfile()]||ftBaseDefaults(ftEditorProfile()),dims=ftEditorDimensions(),a=base[0],b=base[i],r=Math.hypot((b[0]-a[0])*dims.length,(b[1]-a[1])*dims.depth),value=Number(e.target.value),ratio=value/r;if(!Number.isFinite(value)||value<10||!setFTBasePoint(i,[a[0]+(b[0]-a[0])*ratio,a[1]+(b[1]-a[1])*ratio])){toast('此位置无法保持有效的五边形，已保留原形状');renderFTEditor()}});$('#ftBaseReset').onclick=()=>{state.ftBases??={};for(const id of (state.ftBaseLink!==false?Object.keys(FT_PROFILES):[ftEditorProfile()]))state.ftBases[id]=ftBaseDefaults(id);state.ftSet=true;state.ftProfile='FT-1';sync()};renderFTEditor()}

setupFTBaseEditor();if(isFT()){$('.viewer').classList.add('ftBaseMode');yaw=0;pitch=65*Math.PI/180;zoom=1;updateGeometryUI();sync()}

function ftDragging(){return !!ftDragging.controlActive||(typeof renderFTEditor==='function'&&renderFTEditor.edit?.drag!=null)}
function ftBaseCandidate(index,point,seed){
  if(index===0)return null;
  const name=ftEditorProfile(),bases=Object.fromEntries(FT_COMPONENTS.map(c=>[c.name,(seed?.[c.name]||state.ftBases?.[c.name]||ftBaseDefaults(c.name)).map(v=>[...v])]));
  const original=bases[name][index],delta=point.map((x,k)=>x-original[k]),targets=state.ftBaseLink!==false?Object.keys(bases):[name];
  for(const id of targets){
    bases[id][index]=bases[id][index].map((v,k)=>v+delta[k]);
    if(bases[id].some(v=>v.some(x=>x<-.3||x>1.3))||!ftBaseValid(bases[id],id))return null;
  }
  return bases;
}
function applyFTDrag(preview=true){
  const edit=renderFTEditor.edit;if(!edit?.pending||edit.drag==null)return;
  const target=edit.pending;edit.pending=null;
  let candidate=ftBaseCandidate(edit.selected,target,edit.seed),point=target;
  edit.limited=!candidate;
  if(!candidate){
    const from=edit.lastPoint;let low=0,high=1;point=from;
    candidate=ftBaseCandidate(edit.selected,from,edit.seed);
    for(let i=0;i<7;i++){
      const mid=(low+high)/2,p=from.map((x,k)=>x+(target[k]-x)*mid),valid=ftBaseCandidate(edit.selected,p,edit.seed);
      if(valid){low=mid;candidate=valid;point=p}else high=mid;
    }
  }
  if(candidate){state.ftBases=candidate;edit.lastPoint=point}
  $('#ftBaseSvg').classList.toggle('dragLimited',edit.limited);
  renderFTEditor();
  if(preview)renderGL();
}
function setupFTDragHandlers(svg){
  const cursor=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  svg.onpointerdown=e=>{
    if(e.button!==0||!isFT())return;
    const edit=renderFTEditor.edit,points=state.ftBases?.[edit.profile]||ftBaseDefaults(edit.profile),p=cursor(e);
    const target=e.target.closest('[data-ft-corner]');
    let index=target?Number(target.dataset.ftCorner):-1;
    if(index<1){
      let nearest=22;
      points.forEach((point,i)=>{if(!i)return;const distance=Math.hypot(p.x-(22+point[0]*156),p.y-(130-point[1]*108));if(distance<nearest){nearest=distance;index=i}});
    }
    if(index<1)return;
    edit.selected=index;edit.drag=e.pointerId;
    edit.seed=JSON.parse(JSON.stringify(state.ftBases||Object.fromEntries(FT_COMPONENTS.map(c=>[c.name,ftBaseDefaults(c.name)]))));
    edit.lastPoint=[...points[index]];
    edit.offset=[points[index][0]-(p.x-22)/156,points[index][1]-(130-p.y)/108];
    edit.pending=null;edit.frame=null;edit.limited=false;
    svg.setPointerCapture(e.pointerId);svg.classList.add('dragging');e.preventDefault();e.stopPropagation();renderFTEditor();
  };
  svg.onpointermove=e=>{
    const edit=renderFTEditor.edit;if(!edit||edit.drag!==e.pointerId)return;
    const p=cursor(e);edit.pending=[(p.x-22)/156+edit.offset[0],(130-p.y)/108+edit.offset[1]];
    if(edit.frame==null)edit.frame=requestAnimationFrame(()=>{edit.frame=null;applyFTDrag()});
    e.preventDefault();
  };
  const stop=e=>{
    const edit=renderFTEditor.edit;if(!edit||edit.drag!==e.pointerId)return;
    if(edit.frame!=null){cancelAnimationFrame(edit.frame);edit.frame=null}
    applyFTDrag(false);edit.drag=null;edit.pending=null;
    svg.classList.remove('dragging','dragLimited');
    if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);
    sync();
  };
  svg.onpointerup=stop;svg.onpointercancel=stop;svg.onlostpointercapture=stop;
  svg.onkeydown=e=>{
    const target=e.target.closest('[data-ft-corner]');if(!target||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();const index=Number(target.dataset.ftCorner),edit=renderFTEditor.edit,point=[...(state.ftBases?.[edit.profile]||ftBaseDefaults(edit.profile))[index]],step=e.shiftKey?.025:.005;
    point[0]+=e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0;
    point[1]+=e.key==='ArrowDown'?-step:e.key==='ArrowUp'?step:0;
    setFTBasePoint(index,point);
  };
}

function renderFTCornerLabels(){
  const svg=$('#ftCornerLabels');if(!svg)return;
  const active=isFT()&&$('.viewer').classList.contains('ftBaseMode');svg.style.display=active?'block':'none';if(!active)return;
  const rect=canvas.getBoundingClientRect(),viewer=$('.viewer').getBoundingClientRect();
  Object.assign(svg.style,{left:(rect.left-viewer.left)+'px',top:(rect.top-viewer.top)+'px',width:rect.width+'px',height:rect.height+'px'});
  svg.setAttribute('viewBox','0 0 '+w+' '+h);
  const name=ftEditorProfile(),component=FT_COMPONENTS.find(c=>c.name===name)||FT_COMPONENTS[0],p=state.ftSet?ftComponentState(state,component):state;
  const raw=ftModelVertices(p),points=ftEditorPlane()==='top'&&p.ftProfile!=='FT-3'?[7,6,5,9,8].map(i=>raw[i]):raw.slice(0,5),shift=state.ftSet?[component.center[0]*state.length/FT_GROUP_SIZE[0],component.center[1]*state.depth/FT_GROUP_SIZE[1]]:[0,0];
  const bounds=getRotationBounds(getShell()),stage=getUnobstructedStage(),scale=getSafePreviewScale(bounds,stage)*Math.min(zoom,1);
  const project=v=>{const x=v[0]+shift[0]-bounds.center[0],y=v[1]+shift[1]-bounds.center[1],z=v[2]-bounds.center[2],a=x*Math.cos(yaw)-y*Math.sin(yaw),b=x*Math.sin(yaw)+y*Math.cos(yaw);return [w*(1+stage.offsetX)/2+a*scale,h*(1-stage.offsetY)/2-(b*Math.sin(pitch)+z*Math.cos(pitch))*scale]};
  const projected=points.map(project),center=projected.reduce((s,p)=>s.map((x,k)=>x+p[k]/5),[0,0]);
  svg.innerHTML=projected.map((p,i)=>{
    let dx=p[0]-center[0],dy=p[1]-center[1],r=Math.hypot(dx,dy)||1;dx=dx/r*13;dy=dy/r*13;
    const x=p[0]+dx,y=p[1]+dy,selected=renderFTEditor.edit?.selected===i;
    return '<path d="M '+p.join(' ')+' L '+x+' '+y+'" stroke="#6a7d5f" stroke-width=".7"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(selected?3.5:2.5)+'" fill="'+(selected?'#71865e':'#f7f6f0')+'" stroke="#4c6345" stroke-width="1"/><rect x="'+(x-9)+'" y="'+(y-7)+'" width="18" height="13" rx="3" fill="#f7f6f0e8"/><text x="'+x+'" y="'+(y+3)+'" text-anchor="middle" font-size="9" font-weight="600" fill="#334831">P'+(i+1)+'</text>';
  }).join('');
}

function ftSourceSize(name){const p=FT_STANDARD_PRESETS[name];return [p.length,p.depth,p.height]}
function ftSourceTopWidth(name){const p=FT_PROFILES[name],xs=p.vertices.slice(5).map(v=>v[0]);return (Math.max(...xs)-Math.min(...xs))*FT_STANDARD_PRESETS[name].length}
function ftIsApex(p=state){return isFT(p)&&!p.ftSet&&p.ftProfile==='FT-3'}
function ftEnsureSimpleState(){
  if(!isFT())return;
  const name=state.ftSet?'FT-1':state.ftProfile||'FT-1',size=ftSourceSize(name);
  state.ftBases??={};state.ftBaseLink=false;
  state.depth=state.length*size[1]/size[0];
  if(state.ftSet){for(const id of Object.keys(FT_PROFILES))state.ftBases[id]=ftBaseDefaults(id)}
  else if(name!=='FT-3'){
    state.ftBases[name]??=ftBaseDefaults(name);
    state.ftTopSize??=ftSourceTopWidth(name);
    state.ftTopSize=Math.max(Math.max(5,state.length*.12),Math.min(state.length*(state.ftTopShapes?.[name]?1.4:.94),state.ftTopSize));
  }else{
    state.ftBases[name]??=ftBaseDefaults(name);
    state.apexX??=FT_PROFILES[name].vertices[5][0]*100;
    if(!state.ftSimpleVersion)state.apex=FT_PROFILES[name].vertices[5][1]*100;
  }
  state.ftSimpleVersion=1;
  if($('#ftTopSize')){
    const visible=!state.ftSet&&name!=='FT-3';
    $('#ftTopSizeControl').hidden=!visible;
    for(const id of ['ftTopSize','ftTopSizeNumber']){$('#'+id).min=Math.max(5,state.length*.12);$('#'+id).max=state.length*(state.ftTopShapes?.[name]?1.4:.94);$('#'+id).value=Number((state.ftTopSize||ftSourceTopWidth('FT-1')).toFixed(2))}
  }
}
function ftTaperVertices(p){
  const old=FT_PROFILES[p.ftProfile].vertices,base=p.ftBasePoints||p.ftBases?.[p.ftProfile]||ftBaseDefaults(p.ftProfile),ring=[7,6,5,9,8];
  const topNormal=ftCross(old[6].map((x,k)=>x-old[5][k]),old[7].map((x,k)=>x-old[5][k])),top={n:topNormal,d:ftDot(topNormal,old[5])},sides=[];
  for(let i=0;i<5;i++){
    const j=(i+1)%5,a=old[i],n=ftCross(old[j].map((x,k)=>x-a[k]),old[ring[i]].map((x,k)=>x-a[k])),len=Math.hypot(n[0],n[1]),dx=base[j][0]-base[i][0],dy=base[j][1]-base[i][1],r=Math.hypot(dx,dy),out=[dy/r,-dx/r];
    if(ftDot(out,n.slice(0,2))<0)out.forEach((_,k)=>out[k]*=-1);
    sides.push({n:[...out,n[2]/len],d:ftDot(out,base[i])});
  }
  const sample=factor=>{
    const planes=sides.map(q=>({n:[q.n[0],q.n[1],q.n[2]*factor],d:q.d})),result=base.map(v=>[...v,0]),tops=[];
    for(let i=0;i<5;i++){const v=ftIntersection(top,planes[(i+4)%5],planes[i]);if(!v||v.some(x=>!Number.isFinite(x))||v[2]<=.01)return null;result[ring[i]]=v;tops.push(v)}
    let orientation=0;
    for(let i=0;i<5;i++){const a=tops[i],b=tops[(i+1)%5],c=tops[(i+2)%5],cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cross)<.00001||orientation&&Math.sign(cross)!==orientation)return null;orientation=Math.sign(cross)}
    const xs=tops.map(v=>v[0]);return {vertices:result,width:Math.max(...xs)-Math.min(...xs)};
  };
  const target=p.ftTopSize/p.length;let low=0,high=4,best=sample(1),error=best?Math.abs(best.width-target):Infinity;
  for(let i=0;i<25;i++){
    const mid=(low+high)/2,test=sample(mid);
    if(test&&Math.abs(test.width-target)<error){best=test;error=Math.abs(test.width-target)}
    if(!test||test.width<target)high=mid;else low=mid;
  }
  return best?.vertices||old;
}
function ftApexCenter(p=state){
  const points=p.ftBases?.['FT-3']||ftBaseDefaults('FT-3');let area=0,x=0,y=0;
  for(let i=0;i<5;i++){const a=points[i],b=points[(i+1)%5],cross=a[0]*b[1]-b[0]*a[1];area+=cross;x+=(a[0]+b[0])*cross;y+=(a[1]+b[1])*cross}
  const xs=points.map(v=>v[0]),ys=points.map(v=>v[1]),minX=Math.min(...xs),minY=Math.min(...ys);
  return {x:(x/(3*area)-minX)/(Math.max(...xs)-minX)*100,y:(y/(3*area)-minY)/(Math.max(...ys)-minY)*100};
}
function applyFTSimpleUI(){
  const ft=isFT(),apex=ftIsApex(),set=ft&&state.ftSet,taper=ft&&!set&&!apex;
  $('#ftTopSizeControl').hidden=!taper;
  $('.viewer').classList.toggle('ftSetOnly',!!set);
  $('.viewer').classList.toggle('ftSingleTaper',taper);
  $('.dimensionDock').classList.toggle('ftSetControls',!!set);
  $('.dimensionDock').classList.toggle('ftTaperControls',taper);
  $('.dimensionDock').classList.toggle('ftApexControls',apex);
  if($('#ftEditorTabs'))$('#ftEditorTabs').hidden=!(ft&&!set);
  if($('#ftBaseEditor'))$('#ftBaseEditor').hidden=!(ft&&!set);
  if(!(ft&&!set))$('.viewer').classList.remove('ftBaseMode');
  if($('#ftAssembly'))$('#ftAssembly').hidden=!set;
  if(!ft){$('#height').closest('.control').querySelector('label').firstChild.textContent='锥高';$('#heightNumber').title='高度 / Height';if(isTO())for(const id of ['height','heightNumber']){$('#'+id).min=4;$('#'+id).max=60}return;}
  document.querySelectorAll('[data-ft-scope]').forEach(b=>b.classList.toggle('selected',b.dataset.ftScope===(state.ftSet?'FT-123':state.ftProfile)));
  ftEnsureSimpleState();
  $('#depth').closest('.control').hidden=true;
  $('#apex').closest('.control').hidden=!apex;
  $('#apexX').closest('.control').hidden=!apex;
  $('#length').closest('.control').querySelector('label').firstChild.textContent=set?'整体大小':'底面大小';
  $('#length').closest('.control').querySelector('.englishLabel').textContent=set?'Set Size':'Base Size';
  $('#lengthNumber').title=set?'以最大件底面宽度计，三件一起缩放 / Largest base width, linked set scaling':'底面宽度（cm），按原比例缩放 / Uniform base width';
  $('#height').closest('.control').querySelector('label').firstChild.textContent=set?'整体高度':apex?'顶点高度':'高度';
  $('#heightNumber').title=set?'以最大件高度计，三件按原比例联动 / Largest height, linked heights':'高度 / Height';
  for(const id of ['length','lengthNumber']){$('#'+id).min=apex?20:30;$('#'+id).max=set?300:220}
  if(apex)for(const id of ['apex','apexNumber','apexX','apexXNumber']){$('#'+id).min=0;$('#'+id).max=100}
  $('#length').closest('.control').style.order='0';
  $('#ftTopSizeControl').style.order='1';
  $('#height').closest('.control').style.order='2';
  $('#apex').closest('.control').style.order='3';
  $('#apexX').closest('.control').style.order='4';
}
function setupFTSimpleControls(){
  const control=document.createElement('div');control.className='control';control.id='ftTopSizeControl';
  control.innerHTML='<label for="ftTopSize">顶面大小<span class="numberWrap"><input id="ftTopSizeNumber" type="number" min="5" max="200" step=".1">cm</span><small class="englishLabel">Top Size</small></label><input id="ftTopSize" type="range" min="5" max="200" step=".1">';
  $('#controls').append(control);
  for(const id of ['ftTopSize','ftTopSizeNumber'])$('#'+id).oninput=e=>{const value=Number(e.target.value);if(e.target.value===''||!Number.isFinite(value))return;state.ftTopSize=value;sync()};
  const quick=document.createElement('div');quick.className='ftScopeModels';quick.innerHTML=['FT-123','FT-1','FT-2','FT-3'].map(id=>'<button type="button" data-ft-scope="'+id+'">'+id+'</button>').join('');$('#ftBaseSvg').before(quick);quick.querySelectorAll('button').forEach(b=>b.onclick=()=>document.querySelector('[data-preset="'+b.dataset.ftScope+'"]').click());
  for(const id of ['length','height','ftTopSize','apex','apexX'])$('#'+id).addEventListener('pointerdown',()=>{if(isFT())ftDragging.controlActive=true});
  const finish=()=>{if(ftDragging.controlActive){ftDragging.controlActive=false;if(isFT())sync()}};window.addEventListener('pointerup',finish,true);window.addEventListener('pointercancel',finish,true);
  const update=updateGeometryUI;
  updateGeometryUI=function(){update();applyFTSimpleUI()};
  const link=$('#ftLinkBase');if(link)link.hidden=true;
  $('#ftBaseReset').onclick=()=>{state.ftBases??={};state.ftBases['FT-3']=ftBaseDefaults('FT-3');sync()};
  $('#ftBaseEditor>strong').innerHTML='FT-3 底面 <small>Base Shape · cm</small>';
  if(isFT()){ftEnsureSimpleState();updateGeometryUI();sync()}
}

setupFTSimpleControls();

function ftEditorProfile(){return isFT()&&!state.ftSet?state.ftProfile:'FT-1'}
function ftEditorDimensions(){return state}
function ftEditorPlane(){return ftIsApex()?'base':renderFTEditor.edit?.plane||'base'}
function ftEditableSingle(p=state){return isFT(p)&&!p.ftSet}
function ftHasFreeFaces(p){return isFT(p)&&!p.ftSet&&p.ftProfile!=='FT-3'&&!!p.ftTopShapes?.[p.ftProfile]}
function ftFacePoints(p,plane='base'){
  const name=p.ftProfile||'FT-1';
  if(plane==='base'||name==='FT-3')return (p.ftBases?.[name]||ftBaseDefaults(name)).map(v=>[...v]);
  const v=ftDeformedVertices(p);return [7,6,5,9,8].map(i=>v[i].slice(0,2));
}
function ftStoreTop(p,points){
  const cm=points.map(v=>[v[0]*p.length,v[1]*p.depth]),xs=cm.map(v=>v[0]),ys=cm.map(v=>v[1]),width=Math.max(...xs)-Math.min(...xs);
  if(width<5||width>p.length*1.39)return false;
  const center=[(Math.max(...xs)+Math.min(...xs))/2,(Math.max(...ys)+Math.min(...ys))/2];
  p.ftTopShapes??={};p.ftTopCenters??={};
  p.ftTopShapes[p.ftProfile]=cm.map(v=>v.map((x,k)=>(x-center[k])/width));
  p.ftTopCenters[p.ftProfile]=[center[0]/p.length,center[1]/p.depth];p.ftTopSize=width;return true;
}
function ftFreeFaceVertices(p){
  const name=p.ftProfile,old=FT_PROFILES[name].vertices,base=p.ftBases?.[name]||ftBaseDefaults(name),shape=p.ftTopShapes[name],center=p.ftTopCenters?.[name]||[.5,.5],ring=[7,6,5,9,8],result=base.map(v=>[...v,0]);
  const n=ftCross(old[6].map((x,k)=>x-old[5][k]),old[7].map((x,k)=>x-old[5][k])),d=ftDot(n,old[5]);
  shape.forEach((v,i)=>{const x=center[0]+v[0]*p.ftTopSize/p.length,y=center[1]+v[1]*p.ftTopSize/p.depth;result[ring[i]]=[x,y,(d-n[0]*x-n[1]*y)/n[2]]});
  return result;
}
function ftConvexFace(points){
  let sign=0;
  for(let i=0;i<5;i++){const a=points[i],b=points[(i+1)%5],c=points[(i+2)%5],cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cross)<.002||Math.hypot(a[0]-b[0],a[1]-b[1])<.04||sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross)}
  return true;
}
function ftEditSnapshot(){return JSON.parse(JSON.stringify({ftBases:state.ftBases||{},ftTopShapes:state.ftTopShapes||{},ftTopCenters:state.ftTopCenters||{},ftTopSize:state.ftTopSize}))}
function ftFaceCandidate(index,point,seed){
  if(index===0||!ftEditableSingle()||point.some(v=>!Number.isFinite(v)||v<-.3||v>1.3))return null;
  const p={...state,...JSON.parse(JSON.stringify(seed||ftEditSnapshot()))},plane=ftEditorPlane(),points=ftFacePoints(p,plane);
  if(!p.ftBases[p.ftProfile])p.ftBases[p.ftProfile]=ftBaseDefaults(p.ftProfile);
  if(plane==='base'&&p.ftProfile!=='FT-3'&&!p.ftTopShapes?.[p.ftProfile]){if(!ftStoreTop(p,ftFacePoints(p,'top')))return null}
  points[index]=point;if(!ftConvexFace(points))return null;
  if(plane==='top'){if(!ftStoreTop(p,points))return null}else p.ftBases[p.ftProfile]=points;
  const vertices=ftDeformedVertices(p);
  if(!vertices||vertices.some(v=>v.some(x=>!Number.isFinite(x)))||vertices.slice(5).some(v=>v[2]<.025))return null;
  return {ftBases:p.ftBases,ftTopShapes:p.ftTopShapes,ftTopCenters:p.ftTopCenters,ftTopSize:p.ftTopSize};
}
function setFTBasePoint(index,point){const candidate=ftFaceCandidate(index,point);if(!candidate)return false;Object.assign(state,candidate);sync();return true}
function ftHullProfile(vertices){
  const planes=[],count=vertices.length,center=vertices.reduce((a,v)=>a.map((x,k)=>x+v[k]/count),[0,0,0]);
  for(let a=0;a<count-2;a++)for(let b=a+1;b<count-1;b++)for(let c=b+1;c<count;c++){
    const u=vertices[b].map((x,k)=>x-vertices[a][k]),v=vertices[c].map((x,k)=>x-vertices[a][k]);let n=ftCross(u,v),length=Math.hypot(...n);if(length<1e-6)continue;n=n.map(x=>x/length);let d=ftDot(n,vertices[a]);if(ftDot(n,center)>d){n=n.map(x=>-x);d=-d}
    if(vertices.some(v=>ftDot(n,v)-d>.0002)||planes.some(p=>ftDot(p.n,n)>.999999&&Math.abs(p.d-d)<.001))continue;
    const ids=vertices.map((v,i)=>Math.abs(ftDot(n,v)-d)<.001?i:-1).filter(i=>i>=0);
    if(ids.every(i=>vertices[i][2]<.0001))continue;
    planes.push({n,d,ids});
  }
  const triangles=[];
  for(const plane of planes){
    const centroid=plane.ids.reduce((a,i)=>a.map((x,k)=>x+vertices[i][k]/plane.ids.length),[0,0,0]),axis=ftCross(plane.n,Math.abs(plane.n[2])>.9?[0,1,0]:[0,0,1]),length=Math.hypot(...axis),u=axis.map(x=>x/length),v=ftCross(plane.n,u);
    const ids=plane.ids.sort((a,b)=>{const p=vertices[a].map((x,k)=>x-centroid[k]),q=vertices[b].map((x,k)=>x-centroid[k]);return Math.atan2(ftDot(p,v),ftDot(p,u))-Math.atan2(ftDot(q,v),ftDot(q,u))});
    const top=ids.every(i=>i>=5);let logical=1,best=-Infinity;
    if(!top)for(let i=0;i<5;i++){const a=vertices[i],b=vertices[(i+1)%5],dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy);let out=[dy/r,-dx/r];if(out[0]*(center[0]-a[0])+out[1]*(center[1]-a[1])>0)out=out.map(x=>-x);const dot=out[0]*plane.n[0]+out[1]*plane.n[1];if(dot>best){best=dot;logical=i+2}}
    for(let i=1;i<ids.length-1;i++)triangles.push({v:[ids[0],ids[i],ids[i+1]],region:top?'top':'edge',logical});
  }
  return {triangles};
}
function renderFTEditor(){
  const svg=$('#ftBaseSvg');if(!svg||!$('#ftCoordinateInputs'))return;
  if(!ftEditableSingle()){renderFTAssembly();renderFTCornerLabels();return}
  const edit=renderFTEditor.edit||(renderFTEditor.edit={selected:1,drag:null,plane:'base',mode:'distance'});edit.profile=state.ftProfile;if(ftIsApex())edit.plane='base';
  const points=ftFacePoints(state,ftEditorPlane()),project=p=>[22+p[0]*156,130-p[1]*108];
  svg.innerHTML='<defs><pattern id="ftGrid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 H 0 V 12" fill="none" stroke="#94a18b" stroke-width=".7"/></pattern></defs><rect width="200" height="150" fill="url(#ftGrid)"/><polygon points="'+points.map(p=>project(p).join(',')).join(' ')+'" fill="#71865e20" stroke="#617953" stroke-width="1.7"/>'+points.map((p,i)=>{const [x,y]=project(p);return (i?'<circle data-ft-corner="'+i+'" cx="'+x+'" cy="'+y+'" r="17" fill="transparent" stroke="none" pointer-events="all"/>':'')+'<circle '+(i?'data-ft-corner="'+i+'"':'')+' cx="'+x+'" cy="'+y+'" r="6.5" fill="'+(i===edit.selected?'#71865e':'#f7f6f0')+'" stroke="#4c6345" stroke-width="1.5"/><text x="'+(x<100?x+8:x-16)+'" y="'+(y<75?y+15:y-9)+'" fill="#334831" pointer-events="none" font-size="11">P'+(i+1)+'</text>'}).join('');
  [1,2,3,4].forEach(i=>{const input=$('#ftDistance'+i);if(document.activeElement!==input)input.value=Number(Math.hypot((points[i][0]-points[0][0])*state.length,(points[i][1]-points[0][1])*state.depth).toFixed(2))});
  const selected=edit.selected??1;
  for(const [id,axis,scale] of [['ftCoordinateX',0,state.length],['ftCoordinateY',1,state.depth]]){const input=$('#'+id);input.readOnly=selected===0;if(document.activeElement!==input)input.value=Number(((points[selected][axis]-points[0][axis])*scale).toFixed(2))}
  $('#ftCoordinatePoint').textContent='P'+(selected+1);$('#ftCoordinateInputs').hidden=edit.mode!=='coordinate';$('#ftBaseEditor .ftDistances').hidden=edit.mode==='coordinate';
  $('#ftFaceTabs').hidden=ftIsApex();$('#ftBaseReset').textContent=ftEditorPlane()==='top'?'恢复顶面':'恢复底面';
  document.querySelectorAll('[data-ft-plane]').forEach(b=>b.classList.toggle('selected',b.dataset.ftPlane===ftEditorPlane()));
  document.querySelectorAll('[data-ft-input]').forEach(b=>b.classList.toggle('selected',b.dataset.ftInput===(edit.mode||'distance')));
  document.querySelectorAll('[data-ft-point]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.ftPoint)===selected));
  document.querySelectorAll('[data-ft-tab]').forEach(b=>b.classList.toggle('selected',(b.dataset.ftTab==='base')===$('.viewer').classList.contains('ftBaseMode')));
  $('#ftBaseEditor>strong .ftPlaneTitle').textContent=state.ftProfile+' '+(ftEditorPlane()==='top'?'顶面':'底面');
  document.querySelectorAll('[data-ft-scope]').forEach(b=>b.classList.toggle('selected',b.dataset.ftScope===state.ftProfile));
  renderFTCornerLabels();
}
function applyFTDrag(preview=true){
  const edit=renderFTEditor.edit;if(!edit?.pending||edit.drag==null)return;
  const target=edit.pending;edit.pending=null;let candidate=ftFaceCandidate(edit.selected,target,edit.seed),point=target;edit.limited=!candidate;
  if(!candidate){const from=edit.lastPoint;let low=0,high=1;point=from;candidate=ftFaceCandidate(edit.selected,from,edit.seed);for(let i=0;i<7;i++){const mid=(low+high)/2,p=from.map((x,k)=>x+(target[k]-x)*mid),valid=ftFaceCandidate(edit.selected,p,edit.seed);if(valid){low=mid;candidate=valid;point=p}else high=mid}}
  if(candidate){Object.assign(state,candidate);edit.lastPoint=point}
  $('#ftBaseSvg').classList.toggle('dragLimited',edit.limited);renderFTEditor();if(preview)renderGL();
}
function setupFTDragHandlers(svg){
  const cursor=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  svg.onpointerdown=e=>{
    if(e.button!==0||!ftEditableSingle())return;const edit=renderFTEditor.edit,points=ftFacePoints(state,ftEditorPlane()),p=cursor(e),target=e.target.closest('[data-ft-corner]');let index=target?Number(target.dataset.ftCorner):-1;
    if(index<1){let nearest=22;points.forEach((point,i)=>{if(!i)return;const distance=Math.hypot(p.x-(22+point[0]*156),p.y-(130-point[1]*108));if(distance<nearest){nearest=distance;index=i}})}
    if(index<1)return;edit.selected=index;edit.drag=e.pointerId;edit.seed=ftEditSnapshot();edit.lastPoint=[...points[index]];edit.offset=[points[index][0]-(p.x-22)/156,points[index][1]-(130-p.y)/108];edit.pending=null;edit.frame=null;svg.setPointerCapture(e.pointerId);svg.classList.add('dragging');e.preventDefault();renderFTEditor();
  };
  svg.onpointermove=e=>{const edit=renderFTEditor.edit;if(!edit||edit.drag!==e.pointerId)return;const p=cursor(e);edit.pending=[(p.x-22)/156+edit.offset[0],(130-p.y)/108+edit.offset[1]];if(edit.frame==null)edit.frame=requestAnimationFrame(()=>{edit.frame=null;applyFTDrag()});e.preventDefault()};
  const stop=e=>{const edit=renderFTEditor.edit;if(!edit||edit.drag!==e.pointerId)return;if(edit.frame!=null){cancelAnimationFrame(edit.frame);edit.frame=null}applyFTDrag(false);edit.drag=null;edit.pending=null;svg.classList.remove('dragging','dragLimited');if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);sync()};
  svg.onpointerup=stop;svg.onpointercancel=stop;svg.onlostpointercapture=stop;
}
function setupFTFaceCoordinateEditor(){
  const heading=$('#ftBaseEditor>strong');heading.innerHTML='<span class="ftPlaneTitle">底面</span><span class="ftInputModes"><button data-ft-input="distance">距离</button><button data-ft-input="coordinate">坐标</button></span>';
  const tabs=document.createElement('div');tabs.id='ftFaceTabs';tabs.innerHTML='<button data-ft-plane="base">底面 Base</button><button data-ft-plane="top">顶面 Top</button>';$('#ftBaseSvg').before(tabs);
  const inputs=document.createElement('div');inputs.id='ftCoordinateInputs';inputs.hidden=true;inputs.innerHTML='<div class="ftPointPicker">'+[0,1,2,3,4].map(i=>'<button data-ft-point="'+i+'">P'+(i+1)+'</button>').join('')+'</div><div class="ftCoordinateRow"><strong id="ftCoordinatePoint">P2</strong><label>X <input id="ftCoordinateX" type="number" step=".1" aria-label="所选角点相对P1的X坐标"> cm</label><label>Y <input id="ftCoordinateY" type="number" step=".1" aria-label="所选角点相对P1的Y坐标"> cm</label></div>';$('#ftBaseEditor .ftDistances').before(inputs);
  document.querySelectorAll('[data-ft-plane]').forEach(b=>b.onclick=()=>{renderFTEditor.edit.plane=b.dataset.ftPlane;renderFTEditor()});
  document.querySelectorAll('[data-ft-input]').forEach(b=>b.onclick=()=>{renderFTEditor.edit.mode=b.dataset.ftInput;renderFTEditor()});
  document.querySelectorAll('[data-ft-point]').forEach(b=>b.onclick=()=>{renderFTEditor.edit.selected=Number(b.dataset.ftPoint);renderFTEditor()});
  const coordinateChange=()=>{const edit=renderFTEditor.edit,points=ftFacePoints(state,ftEditorPlane()),x=Number($('#ftCoordinateX').value),y=Number($('#ftCoordinateY').value);if(!setFTBasePoint(edit.selected,[points[0][0]+x/state.length,points[0][1]+y/state.depth])){toast('此位置无法保持有效的五边形');renderFTEditor()}};
  $('#ftCoordinateX').onchange=coordinateChange;$('#ftCoordinateY').onchange=coordinateChange;
  [1,2,3,4].forEach(i=>$('#ftDistance'+i).onchange=e=>{const points=ftFacePoints(state,ftEditorPlane()),a=points[0],b=points[i],distance=Math.hypot((b[0]-a[0])*state.length,(b[1]-a[1])*state.depth),value=Number(e.target.value);if(value<5||!Number.isFinite(value)||!setFTBasePoint(i,b.map((v,k)=>a[k]+(v-a[k])*value/distance))){toast('此长度无法保持有效的五边形');renderFTEditor()}});
  $('#ftBaseReset').onclick=()=>{const name=state.ftProfile;if(ftEditorPlane()==='base')state.ftBases[name]=ftBaseDefaults(name);else{delete state.ftTopShapes?.[name];delete state.ftTopCenters?.[name];state.ftTopSize=ftSourceTopWidth(name)}sync()};
  renderFTEditor.edit??={selected:1,drag:null,plane:'base',mode:'distance'};
  if(ftEditableSingle()){$('.viewer').classList.add('ftBaseMode');updateGeometryUI();sync()}
}

setupFTFaceCoordinateEditor();

function isTO(p=state){return p.shape==='to-pyramids'}
function toComponentState(p,name){const source=TO_STANDARD_PRESETS[name],reference=TO_STANDARD_PRESETS['TO-1'];return {...p,toSet:false,toProfile:name,length:p.length,depth:p.depth*source.depth/reference.depth,height:p.height}}
function toSetTransform(v,p,name){const flip=name==='TO-2'?-1:1;return [v[0]*flip+(name==='TO-1'?-1:1)*p.length*.6,v[1]*flip,v[2]]}
function toSetCorners(p){return ['TO-1','TO-2'].flatMap(name=>{const q=toComponentState(p,name);return TO_PROFILES[name].vertices.map(v=>toSetTransform([(v[0]-.5)*q.length,(v[1]-.5)*q.depth,v[2]*q.height],p,name))})}
function buildTOShell(){
  if(state.toProfile==='TO-2')return buildSourceShell();
  if(state.toProfile==='TO-1')return buildTORoundedConcaveShell();
  const key=JSON.stringify([state.toProfile,state.length,state.depth,state.height,state.thickness]);if(buildTOShell.key===key)return buildTOShell.data;
  const profile=TO_PROFILES[state.toProfile]||TO_PROFILES['TO-1'],corners=profile.vertices.map(v=>[(v[0]-.5)*state.length,(v[1]-.5)*state.depth,v[2]*state.height]);
  const sub=(a,b)=>a.map((x,k)=>x-b[k]),unit=n=>{const r=Math.hypot(...n);return r>1e-9?n.map(x=>x/r):[0,0,1]};
  const planes=profile.triangles.map(t=>{const n=unit(ftCross(sub(corners[t[1]],corners[t[0]]),sub(corners[t[2]],corners[t[0]])));return {n,d:ftDot(n,corners[t[0]])}});
  const incident=corners.map((_,i)=>profile.triangles.map((t,j)=>t.includes(i)?j:-1).filter(j=>j>=0)),thickness=Math.min(state.thickness||1.8,state.height*.27);
  const inner=corners.map((p,i)=>{
    const equations=incident[i].map(j=>({n:planes[j].n,d:planes[j].d-thickness}));
    if(p[2]<.0001)equations.push({n:[0,0,1],d:0});
    const rows=[0,1,2].map(k=>({n:[0,1,2].map(l=>equations.reduce((sum,q)=>sum+q.n[k]*q.n[l],0)),d:equations.reduce((sum,q)=>sum+q.n[k]*q.d,0)}));
    const v=ftIntersection(...rows);if(!v||v.some(x=>!Number.isFinite(x)))throw Error('TO inner shell intersection failed');return v;
  });
  const vertices=[],normals=[],faces=[],N=24,edges=new Map();
  profile.triangles.forEach((t,id)=>{for(let i=0;i<3;i++){const a=t[i],b=t[(i+1)%3],key=[a,b].sort((x,y)=>x-y).join(',');if(!edges.has(key))edges.set(key,[]);edges.get(key).push(id)}});
  const vertexNormal=i=>unit(incident[i].reduce((sum,j)=>sum.map((x,k)=>x+planes[j].n[k]),[0,0,0]));
  for(let faceIndex=0;faceIndex<profile.triangles.length;faceIndex++){
    const t=profile.triangles[faceIndex],maps=[new Map(),new Map()],normal=planes[faceIndex].n;
    for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){
      const weights=[(N-i-j)/N,i/N,j/N];let n=[...normal],exact=weights.findIndex(x=>x>.999999);
      if(exact>=0)n=vertexNormal(t[exact]);
      else for(let k=0;k<3;k++){const amount=Math.max(0,1-weights[k]/.035);if(!amount)continue;const edge=[t[(k+1)%3],t[(k+2)%3]].sort((a,b)=>a-b).join(',');for(const adjacent of edges.get(edge)||[])if(adjacent!==faceIndex)n=n.map((x,l)=>x+planes[adjacent].n[l]*amount)}
      n=unit(n);
      for(let side=0;side<2;side++){const source=side?inner:corners,index=vertices.length;maps[side].set(i+','+j,index);vertices.push([0,1,2].map(k=>t.reduce((sum,id,q)=>sum+source[id][k]*weights[q],0)));normals.push(side?n.map(x=>-x):[...n])}
    }
    for(let i=0;i<N;i++)for(let j=0;j<N-i;j++)for(let side=0;side<2;side++){
      const m=maps[side],a=m.get(i+','+j),b=m.get((i+1)+','+j),c=m.get(i+','+(j+1));
      faces.push({v:side?[a,c,b]:[a,b,c],id:faceIndex+1,inner:!!side,normal:side?normal.map(x=>-x):normal,snRegion:'top'});
      if(i+j<N-1){const d=m.get((i+1)+','+(j+1));faces.push({v:side?[b,c,d]:[b,d,c],id:faceIndex+1,inner:!!side,normal:side?normal.map(x=>-x):normal,snRegion:'top'})}
    }
  }
  for(const [edge,adjacent] of edges){const ids=edge.split(',').map(Number);if(ids.some(i=>corners[i][2]>.0001))continue;
    const [a,b]=ids;
    for(let k=0;k<N;k++){const points=[corners,inner].flatMap(source=>[k/N,(k+1)/N].map(r=>source[a].map((x,l)=>x+(source[b][l]-x)*r))),start=vertices.length;vertices.push(...points);normals.push(...points.map(()=>[0,0,-1]));faces.push({v:[start,start+2,start+1],id:adjacent[0]+1,rim:true,normal:[0,0,-1]},{v:[start+1,start+2,start+3],id:adjacent[0]+1,rim:true,normal:[0,0,-1]})}
  }
  buildTOShell.key=key;return buildTOShell.data={vertices,normals,faces};
}
function buildTOSetShell(){
  const key=JSON.stringify([state.length,state.depth,state.height,state.thickness]);if(buildTOSetShell.key===key)return buildTOSetShell.data;
  const original=state,vertices=[],normals=[],faces=[];
  try{['TO-1','TO-2'].forEach((name,component)=>{state=toComponentState(original,name);const mesh=buildTOShell(),offset=vertices.length;vertices.push(...mesh.vertices.map(v=>toSetTransform(v,original,name)));const flip=name==='TO-2'?-1:1;normals.push(...mesh.normals.map(n=>[n[0]*flip,n[1]*flip,n[2]]));faces.push(...mesh.faces.map(f=>({...f,v:f.v.map(i=>i+offset),normal:f.normal?[f.normal[0]*flip,f.normal[1]*flip,f.normal[2]]:f.normal,component})))})}finally{state=original}
  buildTOSetShell.key=key;return buildTOSetShell.data={vertices,normals,faces};
}

function applyTOUI(){if(isTO()){$('#taColorModes').hidden=true;$('#faceButtons').hidden=!!state.toSet;$('#taRegionButtons').hidden=true;if(state.toSet){$('#scopeLabel').textContent='两件同色 / Same Color';selectedFace=0}}}
const toOriginalSyncScheme=syncColorScheme;syncColorScheme=function(){toOriginalSyncScheme();applyTOUI()};
if(!sessionStorage.getItem('matter-to-introduced-v1')){sessionStorage.setItem('matter-to-introduced-v1','1');$('#geometrySelect').value='to-pyramids';$('#geometrySelect').onchange({target:$('#geometrySelect')})}

// Normalize model-specific controls after all family extensions initialize.
updateGeometryUI();sync();

if(isTO()&&state.toSet){yaw=0;pitch=55*Math.PI/180;zoom=1;draw()}

function buildTORoundedConcaveShell(){
  const key=JSON.stringify([state.length,state.depth,state.height,state.thickness]);if(buildTORoundedConcaveShell.key===key)return buildTORoundedConcaveShell.data;
  const corners=TO_PROFILES['TO-1'].vertices.map(v=>[(v[0]-.5)*state.length,(v[1]-.5)*state.depth,v[2]*state.height]),triangles=TO_PROFILES['TO-1'].triangles,radius=state.length*.006,thickness=Math.min(state.thickness||1.8,state.height*.27);
  const sub=(a,b)=>a.map((x,k)=>x-b[k]),unit=v=>{const r=Math.hypot(...v);return r>1e-10?v.map(x=>x/r):[0,0,1]};
  const cells=[[0,1,2,4],[0,2,3,4]].map(ids=>{
    const center=ids.reduce((p,i)=>p.map((x,k)=>x+corners[i][k]/4),[0,0,0]);
    return ids.map((_,i)=>{const face=ids.filter((_,j)=>j!==i),a=corners[face[0]];let n=unit(ftCross(sub(corners[face[1]],a),sub(corners[face[2]],a))),d=ftDot(n,a);if(ftDot(n,center)>d){n=n.map(x=>-x);d=-d}return {n,d,offset:face.every(j=>corners[j][2]<.0001)||face.every(j=>[0,2,4].includes(j))?0:thickness}});
  });
  const center=[0,1,2].map(k=>corners[0][k]*.375+corners[2][k]*.375+corners[4][k]*.25);
  function field(p,inner,normal=false){
    const results=cells.map(planes=>{
      const values=planes.map(q=>ftDot(q.n,p)-q.d+(inner?q.offset:0)),max=Math.max(...values),weights=values.map(v=>Math.exp((v-max)/radius)),total=weights.reduce((a,b)=>a+b,0);
      return {value:max+radius*Math.log(total),gradient:normal?[0,1,2].map(k=>planes.reduce((sum,q,i)=>sum+q.n[k]*weights[i]/total,0)):null};
    });
    const min=Math.min(...results.map(q=>q.value)),weights=results.map(q=>Math.exp((min-q.value)/radius)),total=weights.reduce((a,b)=>a+b,0),value=min-radius*Math.log(total);
    return normal?{value,normal:unit([0,1,2].map(k=>results.reduce((sum,q,i)=>sum+q.gradient[k]*weights[i]/total,0)))}:value;
  }
  function surface(p,inner){
    const direction=sub(p,center);let low=0,high=1.15;
    for(let i=0;i<22;i++){const t=(low+high)/2,q=center.map((x,k)=>x+direction[k]*t);if(field(q,inner)>0)high=t;else low=t}
    return center.map((x,k)=>x+direction[k]*(low+high)/2);
  }
  const vertices=[],normals=[],faces=[],N=40;
  for(let id=0;id<triangles.length;id++){
    const t=triangles[id],maps=[new Map(),new Map()];
    for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++){
      const weights=[N-i-j,i,j].map(x=>(1-Math.cos(Math.PI*x/N))/2),sum=weights.reduce((a,b)=>a+b,0),raw=[0,1,2].map(k=>t.reduce((total,index,q)=>total+corners[index][k]*weights[q]/sum,0));
      for(let side=0;side<2;side++){const p=surface(raw,!!side),n=field(p,!!side,true).normal;maps[side].set(i+','+j,vertices.length);vertices.push(p);normals.push(side?n.map(x=>-x):n)}
    }
    for(let i=0;i<N;i++)for(let j=0;j<N-i;j++)for(let side=0;side<2;side++){
      const m=maps[side],a=m.get(i+','+j),b=m.get((i+1)+','+j),c=m.get(i+','+(j+1)),normal=normals[a];
      faces.push({v:side?[a,c,b]:[a,b,c],id:id+1,inner:!!side,normal});
      if(i+j<N-1){const d=m.get((i+1)+','+(j+1));faces.push({v:side?[b,c,d]:[b,d,c],id:id+1,inner:!!side,normal})}
    }
    for(const [edge,domain] of [[[0,1],k=>[k,0]],[[0,2],k=>[0,k]],[[1,2],k=>[k,N-k]]]){
      if(!edge.every(i=>corners[t[i]][2]<.0001))continue;
      for(let k=0;k<N;k++){const a=domain(k).join(','),b=domain(k+1).join(','),v=[maps[0].get(a),maps[0].get(b),maps[1].get(a),maps[1].get(b)];faces.push({v:[v[0],v[2],v[1]],id:id+1,rim:true,normal:[0,0,-1]},{v:[v[1],v[2],v[3]],id:id+1,rim:true,normal:[0,0,-1]})}
    }
  }
  buildTORoundedConcaveShell.key=key;return buildTORoundedConcaveShell.data={vertices,normals,faces};
}

if(isTO()&&!sessionStorage.getItem('matter-to-sky-blue-default-v1')){sessionStorage.setItem('matter-to-sky-blue-default-v1','1');state.color='#008ff0';state.faces.forEach(f=>{f.color='#008ff0';f.wood=false});state.toMaterials??={};for(const name of ['TO-12','TO-1','TO-2'])if(!state.toMaterials[name])state.toMaterials[name]={color:'#008ff0',faces:Array.from({length:5},()=>({color:'#008ff0',wood:false,finish:'sand'}))};sync()}

function isAE(p=state){return isAR(p)&&/^AE-/.test(p.arProfile||'')}
function aePairEnabled(p=state){return isAE(p)&&!!p.aePair}
function aeSetCorners(p){
  const raw=aeSingleCorners(p),shift=p.length*.57;
  return [...raw.map(v=>[v[0]-shift,v[1],v[2]]),...raw.map(v=>[shift-v[0],v[1],v[2]])];
}
function buildAEPairShell(){
  const single=buildSingleShell();if(buildAEPairShell.source===single)return buildAEPairShell.data;
  const shift=state.length*.57,count=single.vertices.length,flip=n=>[-n[0],n[1],n[2]];
  const vertices=[...single.vertices.map(v=>[v[0]-shift,v[1],v[2]]),...single.vertices.map(v=>[shift-v[0],v[1],v[2]])],normals=[...single.normals.map(v=>[...v]),...single.normals.map(flip)];
  const faces=[...single.faces.map(f=>({...f,component:0})),...single.faces.map(f=>({...f,v:[f.v[0]+count,f.v[2]+count,f.v[1]+count],normal:f.normal?flip(f.normal):f.normal,component:1}))];
  buildAEPairShell.source=single;return buildAEPairShell.data={vertices,normals,faces};
}
function applyAESeriesUI(){
  const tabs=$('#arModelSeries');if(!tabs)return;$('.viewer').classList.toggle('aeModelsViewer',isAE());$('.dimensionDock').classList.toggle('aeControls',isAE());tabs.hidden=!isAR();if(!isAR())return;
  const series=setupAESeries.filter||(isAE()?'ae':'ar');
  document.querySelectorAll('[data-ar-series]').forEach(b=>b.classList.toggle('selected',b.dataset.arSeries===series));
  document.querySelectorAll('#presetButtons [data-preset]').forEach(b=>b.hidden=(b.dataset.preset.startsWith('AE')?'ae':'ar')!==series);
  $('#arSlope').closest('.control').hidden=false;if(isAE())syncAESlope();else for(const id of ['arSlope','arSlopeNumber'])$('#'+id).max=90;
  if(isAE()){
    for(const id of ['height','heightNumber'])$('#'+id).min=5;
    $('#shapeCode strong').textContent='长棱体 · '+(state.aePair?'镜像双件':'偏棱款');
    $('#shapeCode small').textContent=state.aePair?'Ridge Volume · Mirror Pair':'Ridge Volume · Offset';
  }
}
function setupAESeries(){
  const tabs=document.createElement('div');tabs.id='arModelSeries';tabs.hidden=!isAR();tabs.innerHTML='<button data-ar-series="ar">标准款</button><button data-ar-series="ae">不对称款</button>';$('#presetButtons').before(tabs);
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{setupAESeries.filter=b.dataset.arSeries;applyAESeriesUI()});
  const update=updateGeometryUI;updateGeometryUI=function(){update();if(isAR())setupAESeries.filter=isAE()?'ae':'ar';applyAESeriesUI()};
  const drawModels=syncPresetModels;syncPresetModels=function(){drawModels();if(isAR())applyAESeriesUI()};
  if(!sessionStorage.getItem('matter-ae-models-introduced-v1')){
    sessionStorage.setItem('matter-ae-models-introduced-v1','1');
    $('#geometrySelect').value='ar-ridge';$('#geometrySelect').onchange({target:$('#geometrySelect')});
    Object.assign(state,JSON.parse(JSON.stringify(AR_STANDARD_PRESETS['AE1'])));state.presetName='AE1';setupPresetModels.selection='AE1';setupAESeries.filter='ae';
    yaw=-.2;pitch=65*Math.PI/180;zoom=1;updateGeometryUI();sync();
  }else{applyAESeriesUI()}
}

setupAESeries();

function aeSideAngle(p=state){
  if(Number.isFinite(p.aeSlope))return p.aeSlope;
  const profile=AR_PROFILES[p.arProfile],back=Math.max(...profile.vertices.filter(v=>v[2]<.001).map(v=>v[1]))*p.depth,ridge=profile.vertices.find(v=>v[2]>.999)[1]*p.depth;
  return 90+Math.atan2(ridge-back,p.height)*180/Math.PI;
}
function aeSingleCorners(p){
  const profile=AR_PROFILES[p.arProfile],back=Math.max(...profile.vertices.filter(v=>v[2]<.001).map(v=>v[1]))*p.depth,ridge=back+p.height*Math.tan((aeSideAngle(p)-90)*Math.PI/180);
  return profile.vertices.map(v=>[(v[0]-.5)*p.length,(v[2]>.999?ridge:v[1]*p.depth)-p.depth/2,v[2]*p.height]);
}
function syncAESlope(){
  const profile=AR_PROFILES[state.arProfile],back=Math.max(...profile.vertices.filter(v=>v[2]<.001).map(v=>v[1]))*state.depth,min=Math.max(20,Math.ceil((Math.atan2(state.height,Math.max(back,.1))*180/Math.PI+.2)*10)/10);
  state.aeSlope=Math.min(140,Math.max(min,aeSideAngle(state)));
  if(!$('#arSlope'))return;
  for(const id of ['arSlope','arSlopeNumber']){$('#'+id).min=min;$('#'+id).max=140;$('#'+id).value=Number(state.aeSlope.toFixed(2))}
  $('#arSlope').closest('.control').hidden=false;$('#arSlope').closest('.control').style.order='3';
  $('#arSlope').title=$('#arSlopeNumber').title='侧面：90°竖直，大于90°向外倾，小于90°向内收';
}
function setupAESlope(){
  for(const id of ['arSlope','arSlopeNumber']){
    const field=$('#'+id),previous=field.oninput;
    field.oninput=e=>{if(!isAE()){previous(e);return}if(field.value==='')return;const value=Number(field.value);if(!Number.isFinite(value))return;state.aeSlope=Math.min(Number(field.max),Math.max(Number(field.min),value));sync()};
  }
  $('#arSlope').addEventListener('pointerdown',()=>{if(isAE())setupAESlope.dragging=true});
  const finish=()=>{if(setupAESlope.dragging){setupAESlope.dragging=false;if(isAE())sync()}};
  window.addEventListener('pointerup',finish,true);window.addEventListener('pointercancel',finish,true);
  if(isAE()){updateGeometryUI();sync()}
}

setupAESlope();

function resetCurrentMaterials(){
  selectedFace=0;
  const wood=isFreeQuad()||isSquare(),baseColor=wood?'#e5d8bd':isSJ()?'#c1121c':isRI()&&state.snMode!=='two-tone'?'#8a9597':'#008ff0';
  state.faces=Array.from({length:faceCount()+1},()=>({color:baseColor,finish:wood?'smooth':'sand',wood}));
  state.color=baseColor;
  if(isTA()){
    state.taSplitColors={base:'#008ff0',tip:'#f1f0ea'};taSplitRegion='base';
    if(state.taMode!=='face'){state.taMode='two-tone';activateTATwoTone()}
  }else if(isRegionalPoly()&&!isTO()){
    state.snColors=regionalDefaults();snRegion='top';
    if(state.snMode==='two-tone')state.color=state.snColors.top;
    else if(isAR()||isPE()){
      const regions=snSurfaceRegions();
      faceIds().forEach(id=>state.faces[id].color=state.snColors[regions[id]||'top']);
      state.color=state.faces[1].color;
    }
  }
  if(isTO()){
    state.snMode='face';state.toMaterials??={};
    state.toMaterials[state.toSet?'TO-12':state.toProfile]={color:state.color,faces:JSON.parse(JSON.stringify(state.faces))};
  }
}


// One public quadrilateral family; retain internal shape IDs for saved designs.
function isQuadFamily(p=state){return isSquare(p)||isFreeQuad(p)}
function applyQuadFamilyUI(){
  const tabs=$('#quadFamilyTabs');if(!tabs)return;
  tabs.hidden=!isQuadFamily();
  if(!isQuadFamily())return;
  $('#geometrySelect').value='square-pyramid';
  tabs.querySelectorAll('button').forEach(b=>{const active=(b.dataset.quadFamily==='free-quad-pyramid')===isFreeQuad();b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});
  $('#shapeCode strong').textContent='四棱锥';
  $('#shapeCode small').textContent=isFreeQuad()?'Quadrilateral Pyramid · Free Base':'Quadrilateral Pyramid · Regular Base';
}
function setupQuadFamily(){
  const select=$('#geometrySelect'),change=select.onchange;
  select.querySelector('option[value="square-pyramid"]').textContent='四棱锥 · Quadrilateral Pyramid';
  select.querySelector('option[value="free-quad-pyramid"]').remove();
  const tabs=document.createElement('div');tabs.id='quadFamilyTabs';
  tabs.innerHTML='<button type="button" data-quad-family="square-pyramid">规则底面 <small>SF</small></button><button type="button" data-quad-family="free-quad-pyramid">异形底面 <small>Q</small></button>';
  $('#presetButtons').before(tabs);
  let lastShape=isFreeQuad()?'free-quad-pyramid':'square-pyramid';
  const switchShape=shape=>{if(shape==='square-pyramid'||shape==='free-quad-pyramid')lastShape=shape;change({target:{value:shape}});applyQuadFamilyUI()};
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(state.shape!==b.dataset.quadFamily)switchShape(b.dataset.quadFamily)});
  select.onchange=e=>{if(isQuadFamily())lastShape=state.shape;switchShape(e.target.value==='square-pyramid'?lastShape:e.target.value)};
  const update=updateGeometryUI;updateGeometryUI=function(){update();if(isQuadFamily())lastShape=state.shape;applyQuadFamilyUI()};
  const models=syncPresetModels;syncPresetModels=function(){models();applyQuadFamilyUI()};
  applyQuadFamilyUI();
}
setupQuadFamily();

function setupQuadCoordinateInputs(){
  const svg=$('#quadBaseSvg'),coordinates=$('#quadBaseEditor .quadCoordinates');
  const frame=document.createElement('div');frame.className='quadGridFrame';
  svg.before(frame);frame.append(svg,coordinates);
  coordinates.setAttribute('aria-label','所选底角坐标，单位厘米');
  coordinates.title='坐标单位 cm，P1 固定为原点';
  $('#quadX').setAttribute('aria-label','所选底角 X 坐标（cm）');$('#quadY').setAttribute('aria-label','所选底角 Y 坐标（cm）');
}
setupQuadCoordinateInputs();

// Apply the newly requested family default to the active quadrilateral draft once.
if(isQuadFamily()&&!sessionStorage.getItem('matter-quad-birch-default-v1')){
  sessionStorage.setItem('matter-quad-birch-default-v1','1');
  resetCurrentMaterials();sync();
}


function syncSJMirrorControls(){
  const button=$('#sjMirrorToggle');if(!button)return;button.hidden=!isSJ();if(!isSJ())return;
  for(const id of ['SJ-12','SJ-2']){const legacy=$('#presetButtons [data-preset="'+id+'"]');if(legacy)legacy.hidden=true;}
  if(setupPresetModels.selection==='SJ-12')setupPresetModels.selection='SJ-1';
  const name=setupPresetModels.selection,p=SJ_STANDARD_PRESETS[name];
  const match=p&&parameterMatches({...p,sjPair:!!state.sjPair});
  $('#presetButtons').querySelectorAll('[data-preset]').forEach(b=>{const selected=b.dataset.preset===name;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',selected)});
  button.textContent=state.sjPair?'移除镜像':'增加镜像';button.classList.toggle('selected',!!state.sjPair);button.setAttribute('aria-pressed',!!state.sjPair);
  const displayName='SJ-1'+(state.sjPair?'(double)':'');
  renderDimensionSummary(displayName);
  if($('#quickModel'))$('#quickModel').textContent=displayName;
  if(match)state.presetName=name;
}
function setupSJMirrorControls(){
  const button=document.createElement('button');button.type='button';button.id='sjMirrorToggle';button.hidden=true;$('#presetButtons').after(button);
  button.onclick=()=>{state.sjPair=!state.sjPair;getShell.source=null;zoom=1;sync()};
  const update=updateGeometryUI;updateGeometryUI=function(){update();syncSJMirrorControls()};
  const models=syncPresetModels;syncPresetModels=function(){models();syncSJMirrorControls()};
  if(isSJ()&&!sessionStorage.getItem('matter-sj-single-default-v1')){
    sessionStorage.setItem('matter-sj-single-default-v1','1');state.sjPair=false;state.mirrorY=false;setupPresetModels.selection='SJ-1';state.presetName='SJ-1';updateGeometryUI();sync();
  }else syncSJMirrorControls();
}
setupSJMirrorControls();


function apexAxisCenter(p=state){
  if(isFreeQuad(p))return quadCenterPercent(p);
  if(ftIsApex(p))return ftApexCenter(p);
  return {x:isSJ(p)?(100+(p.baseTipX??50))/3:50,y:isSquare(p)?50:100/3};
}
function syncApexAxisButtons(){
  const xControl=$('#apexX').closest('.control'),yControl=$('#apex').closest('.control'),xButton=$('#apexXCenter');
  const separate=isSJ()||isSquare();
  xControl.classList.toggle('axisPositionControl',separate);yControl.classList.toggle('axisPositionControl',separate);
  if(xButton)xButton.hidden=!separate;
  if(!separate){
    const original=$('#apexCenter');original.textContent='顶点居中';original.setAttribute('aria-label','顶点居中');
    if(syncApexAxisButtons.original)syncApexAxisButtons.original();
    return;
  }
  const center=apexAxisCenter();
  for(const [id,key,value,text] of [['apexCenter','apex',center.y,'前后居中'],['apexXCenter','apexX',center.x,'左右居中']]){
    const button=$('#'+id);if(!button)continue;
    const active=Math.abs((state[key]??50)-value)<.0001;
    button.textContent=text;button.title=text+'：仅调整此方向至底面重心';button.setAttribute('aria-label',button.title);button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active);
    button.onclick=()=>{state[key]=value;sync()};
  }
}
function setupApexAxisButtons(){
  const xControl=$('#apexX').closest('.control'),yControl=$('#apex').closest('.control');
  xControl.classList.add('axisPositionControl');yControl.classList.add('axisPositionControl');
  const button=document.createElement('button');button.id='apexXCenter';button.type='button';xControl.append(button);
  syncApexAxisButtons.original=syncApexCenter;syncApexCenter=syncApexAxisButtons;
  const update=updateGeometryUI;updateGeometryUI=function(){update();$('.dimensionDock').classList.toggle('sjDimensionControls',isSJ());if(isSJ())$('#depth').closest('.control').querySelector('label').firstChild.textContent='底面进深';syncApexAxisButtons()};
  $('.dimensionDock').classList.toggle('sjDimensionControls',isSJ());if(isSJ())$('#depth').closest('.control').querySelector('label').firstChild.textContent='底面进深';syncApexAxisButtons();
}
setupApexAxisButtons();

function setupRegularQuadDimensionLayout(){
  const apply=()=>$('.dimensionDock').classList.toggle('regularQuadDimensions',isSquare());
  const update=updateGeometryUI;updateGeometryUI=function(){update();apply()};apply();
}
setupRegularQuadDimensionLayout();


function syncSNMirrorControls(){
  const b=$('#snMirrorToggle');if(!b)return;b.hidden=!isSN();if(!isSN())return;
  const names={SN1L:'SN1',SN1R:'SN1',SN2L:'SN2',SN2R:'SN2'};
  const name=names[setupPresetModels.selection]||setupPresetModels.selection;
  setupPresetModels.selection=name;
  $('#presetButtons').querySelectorAll('[data-preset]').forEach(button=>{const active=button.dataset.preset===name;button.hidden=!['SN1','SN2'].includes(button.dataset.preset);button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active)});
  b.textContent=state.snPair?'移除左右镜像':'增加左右镜像';b.classList.toggle('selected',!!state.snPair);b.setAttribute('aria-pressed',!!state.snPair);
  const p=SN_STANDARD_PRESETS[name],match=p&&parameterMatches({...p,snProfile:state.snProfile,snPair:!!state.snPair});
  const label=name+(state.snPair?'(double)':'')+(match?'':' · 自定义');
  renderDimensionSummary(label);if($('#quickModel'))$('#quickModel').textContent=label;if(match)state.presetName=name;
}
function setupSNMirrorControls(){
  const b=document.createElement('button');b.id='snMirrorToggle';b.type='button';b.hidden=true;$('#presetButtons').after(b);
  b.onclick=()=>{state.snPair=!state.snPair;getShell.source=null;zoom=1;sync()};
  const update=updateGeometryUI;updateGeometryUI=function(){update();syncSNMirrorControls()};
  const models=syncPresetModels;syncPresetModels=function(){models();syncSNMirrorControls()};
  if(isSN()&&!sessionStorage.getItem('matter-sn-optional-mirror-v2')){
    sessionStorage.setItem('matter-sn-optional-mirror-v2','1');state.snPair=false;state.snProfile=/SN-3|SN-4/.test(state.snProfile)?'SN-4':'SN-2';
    const v=defaultPerspective();yaw=v.yaw;pitch=v.pitch;zoom=1;updateGeometryUI();sync();
  }else syncSNMirrorControls();
}
setupSNMirrorControls();


// Mirror across the upright plane of the SN reference view, keeping both pieces at equal depth.
function snMirrorVector(v){const a=-177*Math.PI/180,n=[Math.cos(a),-Math.sin(a)],d=v[0]*n[0]+v[1]*n[1];return [v[0]-2*d*n[0],v[1]-2*d*n[1],v[2]]}
function snMirrorPoint(v,side){const a=-177*Math.PI/180,n=[Math.cos(a),-Math.sin(a)],p=side>0?snMirrorVector(v):v;return [p[0]+side*state.length*.58*n[0],p[1]+side*state.length*.58*n[1],p[2]]}
function snMirrorCorners(corners){return [...corners.map(v=>snMirrorPoint(v,-1)),...corners.map(v=>snMirrorPoint(v,1))]}
function buildSNMirrorShell(){
  const single=buildSingleShell();if(buildSNMirrorShell.source===single)return buildSNMirrorShell.data;
  const count=single.vertices.length;
  const vertices=snMirrorCorners(single.vertices),normals=[...single.normals.map(n=>[...n]),...single.normals.map(snMirrorVector)];
  const faces=[...single.faces.map(f=>({...f,component:0})),...single.faces.map(f=>({...f,component:1,v:[f.v[0]+count,f.v[2]+count,f.v[1]+count],normal:f.normal?snMirrorVector(f.normal):f.normal}))];
  buildSNMirrorShell.source=single;return buildSNMirrorShell.data={vertices,normals,faces};
}
if(isSN()&&!sessionStorage.getItem('matter-sn-reference-view-v3')){
  sessionStorage.setItem('matter-sn-reference-view-v3','1');const view=defaultPerspective();yaw=view.yaw;pitch=view.pitch;zoom=1;sync();
}


function snScaleDimensions(values,key,target,limits){
  const keys=['length','depth','height'];let ratio=target/values[key];
  const min=Math.max(...keys.map(k=>limits[k].min/values[k])),max=Math.min(...keys.map(k=>limits[k].max/values[k]));
  ratio=Math.max(min,Math.min(max,ratio));return Object.fromEntries(keys.map(k=>[k,values[k]*ratio]));
}
function syncSNScaleToggle(){const b=$('#snScaleToggle');if(!b)return;b.hidden=!isSN();b.classList.toggle('selected',!!state.snScaleLinked);b.setAttribute('aria-pressed',!!state.snScaleLinked);b.title=state.snScaleLinked?'已开启：长度、进深、高度等比联动':'开启后，长度、进深、高度等比联动'}
function setupSNScaleToggle(){
  const reset=$('#reset'),actions=document.createElement('span');actions.className='dimensionActions';reset.before(actions);
  const b=document.createElement('button');b.type='button';b.id='snScaleToggle';b.textContent='等比缩放';actions.append(b,reset);
  b.onclick=()=>{state.snScaleLinked=!state.snScaleLinked;syncSNScaleToggle()};
  for(const key of ['length','depth','height'])for(const id of [key,key+'Number']){
    const field=$('#'+id);field.addEventListener('input',e=>{
      if(!isSN()||!state.snScaleLinked)return;e.stopImmediatePropagation();if(field.value==='')return;
      const value=Number(field.value);if(!Number.isFinite(value)||value<=0)return;
      const limits=Object.fromEntries(['length','depth','height'].map(k=>[k,{min:Number($('#'+k).min),max:Number($('#'+k).max)}]));
      Object.assign(state,snScaleDimensions(state,key,value,limits));
      if(field.type==='range')sync();else{for(const k of ['length','depth','height']){$('#'+k).value=state[k];if(k!==key)$('#'+k+'Number').value=Number(state[k].toFixed(2))}draw()}
    },true);
  }
  const update=updateGeometryUI;updateGeometryUI=function(){update();syncSNScaleToggle()};
  const models=syncPresetModels;syncPresetModels=function(){models();syncSNScaleToggle()};syncSNScaleToggle();
}
setupSNScaleToggle();

// SN supports purchasing the complete pair or either handed single as separate presets.
syncSNMirrorControls=function(){};
$('#snMirrorToggle')?.remove();
if(isSN()){restorePresetSelection();updateGeometryUI();sync()}

if(isAE()){restorePresetSelection();updateGeometryUI();sync()}
function peDefaultBase(p=state){return (PE_PROFILES[p.peProfile]||PE_PROFILES['PE-1']).vertices.slice(0,4).map(v=>v.slice(0,2))}
function peDefaultTop(p=state){return (PE_PROFILES[p.peProfile]||PE_PROFILES['PE-1']).vertices.slice(4).map(v=>v.slice(0,2))}
function peReflect(v){const a=179*Math.PI/180,n=[Math.cos(a),-Math.sin(a)],d=v[0]*n[0]+v[1]*n[1];return [v[0]-2*d*n[0],v[1]-2*d*n[1],v[2]]}
function peCanonicalVertices(p=state){const source=PE_PROFILES[p.peProfile]||PE_PROFILES['PE-1'],base=p.peBase||peDefaultBase(p),top=p.peTop||peDefaultTop(p);return [...base.map(v=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,0]),...top.map((v,i)=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,source.vertices[i+4][2]*p.height])]}
function peModelVertices(p=state){const v=peCanonicalVertices(p);return p.peHand==='R'&&!p.pePair?v.map(peReflect):v}
function pePairCorners(corners,p=state){const a=179*Math.PI/180,n=[Math.cos(a),-Math.sin(a)],shift=p.length*.58;return [...corners.map(v=>[v[0]-shift*n[0],v[1]-shift*n[1],v[2]]),...corners.map(v=>{const r=peReflect(v);return [r[0]+shift*n[0],r[1]+shift*n[1],r[2]]})]}
function peDragging(){return !!renderPEEditor.edit?.dragging}
function peHullProfile(vertices){
  const planes=[],count=vertices.length,center=vertices.reduce((a,v)=>a.map((x,k)=>x+v[k]/count),[0,0,0]);
  for(let a=0;a<count-2;a++)for(let b=a+1;b<count-1;b++)for(let c=b+1;c<count;c++){
    const u=vertices[b].map((x,k)=>x-vertices[a][k]),v=vertices[c].map((x,k)=>x-vertices[a][k]);let n=ftCross(u,v),len=Math.hypot(...n);if(len<1e-6)continue;n=n.map(x=>x/len);let d=ftDot(n,vertices[a]);if(ftDot(n,center)>d){n=n.map(x=>-x);d=-d}
    if(vertices.some(v=>ftDot(n,v)-d>.0002)||planes.some(p=>ftDot(p.n,n)>.999999&&Math.abs(p.d-d)<.001))continue;
    const ids=vertices.map((v,i)=>Math.abs(ftDot(n,v)-d)<.001?i:-1).filter(i=>i>=0);if(ids.every(i=>i<4))continue;planes.push({n,d,ids});
  }
  const triangles=[];
  for(const plane of planes){
    const centroid=plane.ids.reduce((a,i)=>a.map((x,k)=>x+vertices[i][k]/plane.ids.length),[0,0,0]),axis=ftCross(plane.n,Math.abs(plane.n[2])>.9?[0,1,0]:[0,0,1]),len=Math.hypot(...axis),u=axis.map(x=>x/len),v=ftCross(plane.n,u);
    const ids=[...plane.ids].sort((a,b)=>{const p=vertices[a].map((x,k)=>x-centroid[k]),q=vertices[b].map((x,k)=>x-centroid[k]);return Math.atan2(ftDot(p,v),ftDot(p,u))-Math.atan2(ftDot(q,v),ftDot(q,u))});
    let logical=ids.includes(0)&&ids.includes(1)?1:ids.includes(1)&&ids.includes(2)?2:ids.includes(3)&&ids.includes(0)?3:ids.every(i=>[2,3,4,5].includes(i))?4:ids.includes(0)||ids.includes(1)?1:4;
    for(let i=1;i<ids.length-1;i++)triangles.push({v:[ids[0],ids[i],ids[i+1]],region:logical===4?'top':'edge',logical});
  }
  return {triangles};
}
function buildPEPairShell(){
  const single=buildSingleShell();if(buildPEPairShell.source===single)return buildPEPairShell.data;const count=single.vertices.length;
  const vertices=pePairCorners(single.vertices),normals=[...single.normals.map(v=>[...v]),...single.normals.map(peReflect)],faces=[...single.faces.map(f=>({...f,component:0})),...single.faces.map(f=>({...f,component:1,v:[f.v[0]+count,f.v[2]+count,f.v[1]+count],normal:f.normal?peReflect(f.normal):f.normal}))];
  buildPEPairShell.source=single;return buildPEPairShell.data={vertices,normals,faces};
}
function pePointInside(point,base){let sign=0;for(let i=0;i<4;i++){const a=base[i],b=base[(i+1)%4],cross=(b[0]-a[0])*(point[1]-a[1])-(b[1]-a[1])*(point[0]-a[0]);if(Math.abs(cross)<.00001)continue;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross)}return true}
function peShapeValid(p){
  const base=p.peBase||peDefaultBase(p),top=p.peTop||peDefaultTop(p);if([...base,...top].some(v=>v.some(x=>!Number.isFinite(x))))return false;
  const cm=base.map(v=>[v[0]*p.length,v[1]*p.depth]);if(!quadValid(cm)||top.some(v=>!pePointInside(v,base)))return false;
  if(Math.hypot((top[0][0]-top[1][0])*p.length,(top[0][1]-top[1][1])*p.depth)<Math.max(3,p.length*.04))return false;
  const hull=peHullProfile(peCanonicalVertices(p));return new Set(hull.triangles.flatMap(t=>t.v)).size===6;
}
function peEditPoint(kind,index,point){
  const base=(state.peBase||peDefaultBase()).map(v=>[...v]),top=(state.peTop||peDefaultTop()).map(v=>[...v]);let candidate={...state,peBase:base,peTop:top};
  if(kind==='base'){
    if(index===0)return false;base[index]=point;
    const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(...xs)-minX,d=Math.max(...ys)-minY;
    if(w<.01||d<.01)return false;
    candidate={...candidate,length:state.length*w,depth:state.depth*d,peBase:base.map(v=>[(v[0]-minX)/w,(v[1]-minY)/d]),peTop:top.map(v=>[(v[0]-minX)/w,(v[1]-minY)/d])};
    if(candidate.length<30||candidate.length>200||candidate.depth<20||candidate.depth>180)return false;
  }else top[index]=point;
  if(!peShapeValid(candidate))return false;if(kind==='base'&&renderPEEditor.edit?.dragging){const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]);renderPEEditor.edit.dragMap={x:Math.min(...xs),y:Math.min(...ys),w:candidate.length/state.length,d:candidate.depth/state.depth}}Object.assign(state,candidate);return true;
}
function renderPEEditor(){
  if(!$('#peBaseEditor'))return;const active=isPE(),edit=renderPEEditor.edit||(renderPEEditor.edit={selected:1,dragging:false,mode:'view'});
  $('.viewer').classList.toggle('peEditorViewer',active);$('.viewer').classList.toggle('peBaseMode',active&&edit.mode==='base');$('#peEditorTabs').hidden=!active;$('#peBaseEditor').hidden=!active||edit.mode!=='base';
  if(!active)return;
  $('#shapeCode strong').textContent='斜棱体'+(state.pePair?' · 双件':'');$('#shapeCode small').textContent=state.pePair?'Sloped Ridge Volume · Pair':'Sloped Ridge Volume';
  $('.addQuantity').firstChild.textContent=state.pePair?'组数':'数量';
  $('#peEditorTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.peTab===edit.mode));
  const base=state.peBase||peDefaultBase(),top=state.peTop||peDefaultTop(),p=peEditorProject;
  let svg='<defs><pattern id="peGrid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 H 0 V 12" fill="none" stroke="#94a18b" stroke-width=".6"/></pattern></defs><rect width="240" height="136" fill="url(#peGrid)"/><polygon points="'+base.map(v=>p(v).join(',')).join(' ')+'" fill="#71865e18" stroke="#617953" stroke-width="1.5"/><path d="M '+p(top[0]).join(' ')+' L '+p(top[1]).join(' ')+'" stroke="#607c50" stroke-width="1.5" stroke-dasharray="4 2"/>';
  [...base,...top].forEach((v,i)=>{const [x,y]=p(v);svg+=(i?'<circle data-pe-point="'+i+'" cx="'+x+'" cy="'+y+'" r="12" fill="transparent"/>':'')+'<circle '+(i?'data-pe-point="'+i+'"':'')+' cx="'+x+'" cy="'+y+'" r="4.8" fill="'+(i===edit.selected?'#71865e':i>3?'#bfd4a6':'#f7f6f0')+'" stroke="#4c6345" stroke-width="1.2"/><text x="'+(x>210?x-17:x+7)+'" y="'+(y<20?y+14:y-6)+'" fill="#334831" font-size="10" pointer-events="none">'+(i<4?'P'+(i+1):'V'+(i-3))+'</text>'});
  $('#peBaseSvg').innerHTML=svg;
  const selected=edit.selected,point=selected<4?base[selected]:top[selected-4],origin=base[0];$('#peSelected').textContent=selected<4?'P'+(selected+1):'V'+(selected-3);
  for(const [id,axis,size]of [['peX',0,state.length],['peY',1,state.depth]]){const f=$('#'+id);f.readOnly=selected===0;if(document.activeElement!==f)f.value=Number(((point[axis]-origin[axis])*size).toFixed(2))}
  for(let i=0;i<2;i++)for(const [axis,key]of [[0,'X'],[1,'Y']]){const f=$('#peV'+i+key);if(document.activeElement!==f)f.value=Number((top[i][axis]*100).toFixed(2))}
  $('#pePointChoices').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',Number(b.dataset.pePick)===selected));
  $('#peEditorModel').value=setupPresetModels.selection;
}
function peEditorProject(v){const map=renderPEEditor.edit?.dragging&&renderPEEditor.edit.dragMap;if(map)v=[map.x+v[0]*map.w,map.y+v[1]*map.d];const mirrored=state.peHand==='R'&&!state.pePair;return [mirrored?24+v[0]*192:216-v[0]*192,118-v[1]*100]}
function peEditorUnproject(v){const mirrored=state.peHand==='R'&&!state.pePair;return [mirrored?(v.x-24)/192:(216-v.x)/192,(118-v.y)/100]}
function setupPEEditor(){
  const sidebar=$('.previewSidebar'),tabs=document.createElement('div');tabs.id='peEditorTabs';tabs.innerHTML='<button type="button" data-pe-tab="view">视角 <small>Views</small></button><button type="button" data-pe-tab="base">底面 <small>Base</small></button>';sidebar.prepend(tabs);
  const panel=document.createElement('div');panel.id='peBaseEditor';panel.innerHTML='<div class="peEditorHeading"><strong>底面与顶点 <small>Base & Vertices</small></strong><button type="button" id="peShapeReset">恢复形状</button></div><select id="peEditorModel" aria-label="斜棱体型号"></select><svg id="peBaseSvg" viewBox="0 0 240 136" aria-label="底面四角及两个顶点的位置"></svg><div id="pePointChoices">'+['P1','P2','P3','P4','V1','V2'].map((n,i)=>'<button type="button" data-pe-pick="'+i+'">'+n+'</button>').join('')+'</div><div class="peCoordinates"><strong id="peSelected">P2</strong><label>X <input id="peX" type="number" step=".1" aria-label="所选点 X 坐标"></label><label>Y <input id="peY" type="number" step=".1" aria-label="所选点 Y 坐标"></label><span>cm</span></div><div class="peVertexInputs">'+[0,1].map(i=>'<strong>V'+(i+1)+'</strong><label>前后 <input type="number" id="peV'+i+'Y" step=".1" min="0" max="100" aria-label="V'+(i+1)+' 前后位置">%</label><label>左右 <input type="number" id="peV'+i+'X" step=".1" min="0" max="100" aria-label="V'+(i+1)+' 左右位置">%</label>').join('')+'</div><p>P1 固定原点 · 拖动 P2–P4、V1/V2</p>';sidebar.append(panel);
  for(const name of Object.keys(PE_STANDARD_PRESETS)){const option=document.createElement('option');option.value=name;option.textContent=name;$('#peEditorModel').append(option)}
  $('#peEditorModel').onchange=e=>{const button=$('#presetButtons [data-preset="'+e.target.value+'"]');button?.click()};
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{renderPEEditor.edit.mode=b.dataset.peTab;renderPEEditor()});
  $('#pePointChoices').querySelectorAll('button').forEach(b=>b.onclick=()=>{renderPEEditor.edit.selected=Number(b.dataset.pePick);renderPEEditor()});
  $('#peShapeReset').onclick=()=>{state.peBase=null;state.peTop=null;sync()};
  for(const id of ['peX','peY'])$('#'+id).onchange=()=>{const edit=renderPEEditor.edit,base=state.peBase||peDefaultBase(),point=[base[0][0]+Number($('#peX').value)/state.length,base[0][1]+Number($('#peY').value)/state.depth];if(!peEditPoint(edit.selected<4?'base':'top',edit.selected<4?edit.selected:edit.selected-4,point))toast('请保持底面凸四边形，顶点位于底面以内');sync()};
  for(let i=0;i<2;i++)for(const [axis,key]of [[0,'X'],[1,'Y']])$('#peV'+i+key).onchange=e=>{const point=[...(state.peTop||peDefaultTop())[i]];point[axis]=Number(e.target.value)/100;if(!peEditPoint('top',i,point))toast('这个位置会使顶点或面退化，请稍微向内调整');sync()};
  const svg=$('#peBaseSvg');svg.onpointerdown=e=>{const hit=e.target.closest('[data-pe-point]');if(!hit)return;const edit=renderPEEditor.edit;edit.selected=Number(hit.dataset.pePoint);edit.dragMap=null;const raw=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),points=[...(state.peBase||peDefaultBase()),...(state.peTop||peDefaultTop())],projected=peEditorProject(points[edit.selected]);edit.offset=[projected[0]-raw.x,projected[1]-raw.y];edit.dragging=true;edit.pointer=e.pointerId;edit.seed={length:state.length,depth:state.depth,peBase:JSON.parse(JSON.stringify(state.peBase)),peTop:JSON.parse(JSON.stringify(state.peTop))};svg.setPointerCapture(e.pointerId);e.preventDefault();renderPEEditor()};
  svg.onpointermove=e=>{const edit=renderPEEditor.edit;if(!edit.dragging||edit.pointer!==e.pointerId)return;edit.pending={x:e.clientX,y:e.clientY};if(edit.frame)return;edit.frame=requestAnimationFrame(()=>{edit.frame=null;if(!edit.dragging||!edit.pending)return;const q=new DOMPoint(edit.pending.x,edit.pending.y).matrixTransform(svg.getScreenCTM().inverse()),point=peEditorUnproject({x:q.x+edit.offset[0],y:q.y+edit.offset[1]}),previous={length:state.length,depth:state.depth,peBase:state.peBase,peTop:state.peTop};Object.assign(state,edit.seed);if(!peEditPoint(edit.selected<4?'base':'top',edit.selected<4?edit.selected:edit.selected-4,point))Object.assign(state,previous);sync()})};
  const stop=()=>{const edit=renderPEEditor.edit;if(!edit.dragging)return;edit.dragging=false;if(edit.frame)cancelAnimationFrame(edit.frame);edit.frame=null;sync()};svg.onpointerup=stop;svg.onpointercancel=stop;
  const update=updateGeometryUI;updateGeometryUI=function(){update();renderPEEditor()};const models=syncPresetModels;syncPresetModels=function(){models();renderPEEditor()};renderPEEditor();
}
setupPEEditor();
if(isPE()){restorePresetSelection();updateGeometryUI();sync()}


function riRawVertices(p=state){const profile=RI_PROFILES[p.riProfile]||RI_PROFILES['RI-1'];return insetRIRidge(symmetrizeRIVertices(profile.vertices.map(v=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,v[2]*p.height])),p.riInset??.28,p.riShoulder??.6)}
function riDefaultBase(p=state){return riRawVertices(p).slice(0,5).map(v=>[v[0]/p.length+.5,v[1]/p.depth+.5])}
function riDefaultTop(p=state){return riRawVertices(p).slice(5).map(v=>[v[0]/p.length+.5,v[1]/p.depth+.5])}
function riModelVertices(p=state){if(!p.riBase&&!p.riTop)return riRawVertices(p);return riPlanarSolution(p)?.vertices||riRawVertices(p)}
function riDragging(){return !!renderRIEditor.edit?.dragging}
function riBaseValid(base,p=state){let sign=0,area=0;for(let i=0;i<5;i++){const a=base[i],b=base[(i+1)%5],c=base[(i+2)%5],cross=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(cross)<.0002||Math.hypot((b[0]-a[0])*p.length,(b[1]-a[1])*p.depth)<5)return false;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross);area+=a[0]*b[1]-b[0]*a[1]}return Math.abs(area)*p.length*p.depth>200}
function riPointInside(point,base){let sign=0;for(let i=0;i<5;i++){const a=base[i],b=base[(i+1)%5],cross=(b[0]-a[0])*(point[1]-a[1])-(b[1]-a[1])*(point[0]-a[0]);if(Math.abs(cross)<.00001)continue;if(sign&&Math.sign(cross)!==sign)return false;sign=Math.sign(cross)}return true}
function riShapeValid(p){const solution=riPlanarSolution(p),base=p.riBase||riDefaultBase(p);if(!solution||!riBaseValid(base,p)||solution.top.some(v=>!riPointInside(v,base)))return false;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.hypot((solution.top[i][0]-solution.top[j][0])*p.length,(solution.top[i][1]-solution.top[j][1])*p.depth)<3)return false;return riFiveFacesValid(solution.vertices)}
function riEditPoint(kind,index,point){
  const base=(state.riBase||riDefaultBase()).map(v=>[...v]),top=(state.riTop||riDefaultTop()).map(v=>[...v]);let candidate={...state,riBase:base,riTop:top};
  if(kind==='base'){
    if(index===0)return false;base[index]=point;
    const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(...xs)-minX,d=Math.max(...ys)-minY;if(w<.01||d<.01)return false;
    candidate={...candidate,length:state.length*w,depth:state.depth*d,riBase:base.map(v=>[(v[0]-minX)/w,(v[1]-minY)/d]),riTop:top.map(v=>[(v[0]-minX)/w,(v[1]-minY)/d])};
    if(candidate.length<30||candidate.length>200||candidate.depth<20||candidate.depth>180)return false;
  }else top[index]=point;
  const planar=riPlanarSolution(candidate);if(!planar)return false;candidate.riTop=planar.top;if(!riShapeValid(candidate))return false;
  if(kind==='base'&&renderRIEditor.edit?.dragging){const xs=base.map(v=>v[0]),ys=base.map(v=>v[1]);renderRIEditor.edit.dragMap={x:Math.min(...xs),y:Math.min(...ys),w:candidate.length/state.length,d:candidate.depth/state.depth}}
  Object.assign(state,candidate);return true;
}

function riHullProfile(vertices){const logical=[1,1,1,2,3,3,4,4,5];return {triangles:RI_PROFILES['RI-1'].triangles.map((t,i)=>({...t,logical:logical[i]}))}}
function renderRIEditor(){
  if(!$('#riBaseEditor'))return;const active=isRI(),edit=renderRIEditor.edit||(renderRIEditor.edit={selected:1,dragging:false,mode:'view'});
  $('.viewer').classList.toggle('riEditorViewer',active);$('.viewer').classList.toggle('riBaseMode',active&&edit.mode==='base');$('#riEditorTabs').hidden=!active;$('#riBaseEditor').hidden=!active||edit.mode!=='base';
  if(!active)return;
  $('#riEditorTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.riTab===edit.mode));
  const base=state.riBase||riDefaultBase(),top=state.riTop||riDefaultTop(),p=riEditorProject;
  let svg='<defs><pattern id="riGrid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 H 0 V 12" fill="none" stroke="#94a18b" stroke-width=".6"/></pattern></defs><rect width="240" height="136" fill="url(#riGrid)"/><polygon points="'+base.map(v=>p(v).join(',')).join(' ')+'" fill="#71865e18" stroke="#617953" stroke-width="1.5"/><path d="M '+p(top[0]).join(' ')+' L '+p(top[1]).join(' ')+'" stroke="#607c50" stroke-width="1.5" stroke-dasharray="4 2"/>';
  [...base,...top].forEach((v,i)=>{const [x,y]=p(v);svg+=(i?'<circle data-ri-point="'+i+'" cx="'+x+'" cy="'+y+'" r="12" fill="transparent"/>':'')+'<circle '+(i?'data-ri-point="'+i+'"':'')+' cx="'+x+'" cy="'+y+'" r="4.8" fill="'+(i===edit.selected?'#71865e':i>4?'#bfd4a6':'#f7f6f0')+'" stroke="#4c6345" stroke-width="1.2"/><text x="'+(x>210?x-17:x+7)+'" y="'+(y<20?y+14:y-6)+'" fill="#334831" font-size="10" pointer-events="none">'+(i<5?'P'+(i+1):'V'+(i-4))+'</text>'});
  $('#riBaseSvg').innerHTML=svg;
  const selected=edit.selected,point=selected<5?base[selected]:top[selected-5],origin=base[0];$('#riSelected').textContent=selected<5?'P'+(selected+1):'V'+(selected-4);
  for(const [id,axis,size]of [['riX',0,state.length],['riY',1,state.depth]]){const f=$('#'+id);f.readOnly=selected===0;if(document.activeElement!==f)f.value=Number(((point[axis]-origin[axis])*size).toFixed(2))}
  for(let i=0;i<3;i++)for(const [axis,key]of [[0,'X'],[1,'Y']]){const f=$('#riV'+i+key);if(document.activeElement!==f)f.value=Number((top[i][axis]*100).toFixed(2))}
  $('#riPointChoices').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',Number(b.dataset.riPick)===selected));
  $('#riEditorModel').value=setupPresetModels.selection;
}
function riEditorProject(v){const map=renderRIEditor.edit?.dragging&&renderRIEditor.edit.dragMap;if(map)v=[map.x+v[0]*map.w,map.y+v[1]*map.d];return [24+v[0]*192,118-v[1]*100]}
function riEditorUnproject(v){return [(v.x-24)/192,(118-v.y)/100]}
function setupRIEditor(){
  const sidebar=$('.previewSidebar'),tabs=document.createElement('div');tabs.id='riEditorTabs';tabs.innerHTML='<button type="button" data-ri-tab="view">视角 <small>Views</small></button><button type="button" data-ri-tab="base">底面 <small>Base</small></button>';sidebar.prepend(tabs);
  const panel=document.createElement('div');panel.id='riBaseEditor';panel.innerHTML='<div class="riEditorHeading"><strong>底面与顶点 <small>Base & Vertices</small></strong><button type="button" id="riShapeReset">恢复形状</button></div><select id="riEditorModel" aria-label="五棱体型号"></select><svg id="riBaseSvg" viewBox="0 0 240 136" aria-label="底面五角及三个顶点的位置"></svg><div id="riPointChoices">'+['P1','P2','P3','P4','P5','V1','V2','V3'].map((n,i)=>'<button type="button" data-ri-pick="'+i+'">'+n+'</button>').join('')+'</div><div class="riCoordinates"><strong id="riSelected">P2</strong><label>X <input id="riX" type="number" step=".1" aria-label="所选点 X 坐标"></label><label>Y <input id="riY" type="number" step=".1" aria-label="所选点 Y 坐标"></label><span>cm</span></div><div class="riVertexInputs">'+[0,1,2].map(i=>'<strong>V'+(i+1)+'</strong><label>前后 <input type="number" id="riV'+i+'Y" step=".1" min="0" max="100" aria-label="V'+(i+1)+' 前后位置">%</label><label>左右 <input type="number" id="riV'+i+'X" step=".1" min="0" max="100" aria-label="V'+(i+1)+' 左右位置">%</label>').join('')+'</div><p>P1 固定原点 · 顶部点联动保持五个平面</p>';sidebar.append(panel);
  for(const name of Object.keys(RI_STANDARD_PRESETS)){const option=document.createElement('option');option.value=name;option.textContent=name;$('#riEditorModel').append(option)}
  $('#riEditorModel').onchange=e=>{const button=$('#presetButtons [data-preset="'+e.target.value+'"]');button?.click()};
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{renderRIEditor.edit.mode=b.dataset.riTab;renderRIEditor()});
  $('#riPointChoices').querySelectorAll('button').forEach(b=>b.onclick=()=>{renderRIEditor.edit.selected=Number(b.dataset.riPick);renderRIEditor()});
  $('#riShapeReset').onclick=()=>{state.riBase=null;state.riTop=null;sync()};
  for(const id of ['riX','riY'])$('#'+id).onchange=()=>{const edit=renderRIEditor.edit,base=state.riBase||riDefaultBase(),point=[base[0][0]+Number($('#riX').value)/state.length,base[0][1]+Number($('#riY').value)/state.depth];if(!riEditPoint(edit.selected<5?'base':'top',edit.selected<5?edit.selected:edit.selected-5,point))toast('请保持底面凸五边形，顶点位于底面以内');sync()};
  for(let i=0;i<3;i++)for(const [axis,key]of [[0,'X'],[1,'Y']])$('#riV'+i+key).onchange=e=>{const point=[...(state.riTop||riDefaultTop())[i]];point[axis]=Number(e.target.value)/100;if(!riEditPoint('top',i,point))toast('这个位置会使顶点或面退化，请稍微向内调整');sync()};
  const svg=$('#riBaseSvg');svg.onpointerdown=e=>{const hit=e.target.closest('[data-ri-point]');if(!hit)return;const edit=renderRIEditor.edit;edit.selected=Number(hit.dataset.riPoint);edit.dragMap=null;const raw=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),points=[...(state.riBase||riDefaultBase()),...(state.riTop||riDefaultTop())],projected=riEditorProject(points[edit.selected]);edit.offset=[projected[0]-raw.x,projected[1]-raw.y];edit.dragging=true;edit.pointer=e.pointerId;edit.seed={length:state.length,depth:state.depth,riBase:JSON.parse(JSON.stringify(state.riBase)),riTop:JSON.parse(JSON.stringify(state.riTop))};svg.setPointerCapture(e.pointerId);e.preventDefault();renderRIEditor()};
  svg.onpointermove=e=>{const edit=renderRIEditor.edit;if(!edit.dragging||edit.pointer!==e.pointerId)return;edit.pending={x:e.clientX,y:e.clientY};if(edit.frame)return;edit.frame=requestAnimationFrame(()=>{edit.frame=null;if(!edit.dragging||!edit.pending)return;const q=new DOMPoint(edit.pending.x,edit.pending.y).matrixTransform(svg.getScreenCTM().inverse()),point=riEditorUnproject({x:q.x+edit.offset[0],y:q.y+edit.offset[1]}),previous={length:state.length,depth:state.depth,riBase:state.riBase,riTop:state.riTop};Object.assign(state,edit.seed);if(!riEditPoint(edit.selected<5?'base':'top',edit.selected<5?edit.selected:edit.selected-5,point))Object.assign(state,previous);sync()})};
  const stop=()=>{const edit=renderRIEditor.edit;if(!edit.dragging)return;edit.dragging=false;if(edit.frame)cancelAnimationFrame(edit.frame);edit.frame=null;sync()};svg.onpointerup=stop;svg.onpointercancel=stop;
  const update=updateGeometryUI;updateGeometryUI=function(){update();renderRIEditor()};const models=syncPresetModels;syncPresetModels=function(){models();renderRIEditor()};renderRIEditor();
}
setupRIEditor();
if(isRI()){restorePresetSelection();updateGeometryUI();sync()}

function riPlanarSolution(p=state){
  const base=p.riBase||riDefaultBase(p),top=(p.riTop||riDefaultTop(p)).map(v=>[...v]),peak=top[1];
  const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
  function intersection(a,b,c,d){const u=b.map((x,i)=>x-a[i]),v=d.map((x,i)=>x-c[i]),den=cross(u,v);if(Math.abs(den)<1e-7)return null;const t=cross(c.map((x,i)=>x-a[i]),v)/den;return a.map((x,i)=>x+t*u[i])}
  const left=intersection(base[0],base[1],base[4],base[3]),right=intersection(base[0],base[1],base[2],base[3]);if(!left||!right)return null;
  const heights=[0,1,0];
  for(const [index,origin]of [[0,left],[2,right]]){
    const direction=peak.map((x,i)=>x-origin[i]),cm=[direction[0]*p.length,direction[1]*p.depth],delta=[(top[index][0]-origin[0])*p.length,(top[index][1]-origin[1])*p.depth],length=cm[0]**2+cm[1]**2;if(length<1e-8)return null;
    const t=Math.max(.12,Math.min(.96,(delta[0]*cm[0]+delta[1]*cm[1])/length));top[index]=origin.map((x,i)=>x+t*direction[i]);heights[index]=t;
  }
  return {top,vertices:[...base.map(v=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,0]),...top.map((v,i)=>[(v[0]-.5)*p.length,(v[1]-.5)*p.depth,heights[i]*p.height])]};
}
function riFiveFacesValid(vertices){
  const groups=[[1,0,5,6,7],[1,7,2],[2,7,6,3],[3,6,5,4],[4,5,0]],center=vertices.reduce((a,v)=>a.map((x,k)=>x+v[k]/8),[0,0,0]);
  for(const ids of groups){const a=vertices[ids[0]],u=vertices[ids[1]].map((x,k)=>x-a[k]),v=vertices[ids[2]].map((x,k)=>x-a[k]);let normal=ftCross(u,v),length=Math.hypot(...normal);if(length<1e-6)return false;normal=normal.map(x=>x/length);let d=ftDot(normal,a);if(ftDot(normal,center)>d){normal=normal.map(x=>-x);d=-d}if(ids.some(i=>Math.abs(ftDot(normal,vertices[i])-d)>.00001)||vertices.some(v=>ftDot(normal,v)-d>.00001))return false}
  return true;
}

if(isRI()&&(state.riBase||state.riTop)){const planar=riPlanarSolution(state);if(planar&&riFiveFacesValid(planar.vertices))state.riTop=planar.top;else{state.riBase=null;state.riTop=null}buildSourceShell.key=null;sync()}

/* BEGIN PHONE EDITOR */
// Phone layout. Reuse the editor's controls, model and event handlers at every size.
function fitMobilePreview(bounds,stage) {
  // Fit the actual assembly, including both halves of an asymmetric pair.
  const points = (stage.shell || previewShell()).vertices;
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch) * ((isFT() || isTO()) ? 1 : -1);
  let left = Infinity, right = -Infinity, low = Infinity, high = -Infinity;
  for (const v of points) {
    const x = v[0]-bounds.center[0], y = v[1]-bounds.center[1], z = v[2]-bounds.center[2];
    const u = x*cy-y*sy, t = (x*sy+y*cy)*sp+z*cp;
    left = Math.min(left,u); right = Math.max(right,u);
    low = Math.min(low,t); high = Math.max(high,t);
  }
  const padding = !stage.shell && isFT() && $('.viewer').classList.contains('ftBaseMode') ? 26 : 12;
  const scale = Math.min(Math.max(w-36,1)/Math.max(.01,right-left),
                         Math.max(h-2*padding,1)/Math.max(.01,high-low));
  stage.offsetX = -(right+left)*scale*Math.min(zoom,1)/Math.max(w,1);
  stage.offsetY = -(high+low)*scale*Math.min(zoom,1)/Math.max(h,1);
  return scale;
}

function setupMobileEditor() {
  const query = window.matchMedia('(max-width: 900px), (max-width: 960px) and (max-height: 540px)');
  const flow = $('.workspace'), viewer = $('.viewer'), settings = $('.settings');
  const sidebar = $('.previewSidebar'), head = $('.viewerTop');
  const stage = document.createElement('section');
  stage.id = 'mobileStage';
  stage.setAttribute('aria-label','实时造型预览');
  const tools = document.createElement('div');
  tools.id = 'mobileTools';
  tools.innerHTML = `
    <button type="button" aria-label="复位预览视角" title="复位预览视角">
      <svg viewBox="0 0 24 24"><path d="M3.6 10a8.5 8.5 0 1 1 1.7 7M3.5 4v6h6"/></svg>
    </button>
    <button type="button" aria-label="放大预览" aria-pressed="false">
      <svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>
      <svg viewBox="0 0 24 24"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>
    </button>`;
  tools.firstElementChild.onclick = () => $('#resetView').click();
  const expand = tools.lastElementChild;
  function enlarge(active) {
    stage.classList.toggle('enlarged',active);
    expand.setAttribute('aria-pressed',active);
    expand.setAttribute('aria-label',active ? '缩小预览' : '放大预览');
  }
  expand.onclick = () => enlarge(!stage.classList.contains('enlarged'));
  const jumps = document.createElement('nav');
  jumps.id = 'mobileSections';
  jumps.setAttribute('aria-label','编辑器分区');
  const palette = document.createElement('section'), views = document.createElement('section');
  palette.id = 'mobilePalette';
  views.id = 'mobileViews';
  const baseTabs = [...sidebar.querySelectorAll('[id$="EditorTabs"]')];
  const currentBase = () => baseTabs.find(tabs => !tabs.hidden && tabs.offsetHeight);
  const sections = [
    ['型号',$('.presetPanel')],['尺寸',$('.dimensionDock')],['底面',null],
    ['配色',palette],['视角',views]
  ];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const jumpButtons = sections.map(([label,section]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = () => {
      if (stage.classList.contains('enlarged')) enlarge(false);
      const target = section || currentBase();
      if (!target) return;
      if (!section && !target.lastElementChild.classList.contains('selected')) target.lastElementChild.click();
      const top = target === sections[0][1] ? 0 :
        target.getBoundingClientRect().top + window.scrollY - stickyHeight() - 10;
      window.scrollTo({top:Math.max(0,top),behavior:motion.matches ? 'instant' : 'smooth'});
    };
    jumps.append(b);
    return b;
  });
  function stickyHeight() {
    return getComputedStyle(stage).position === 'sticky' && stage.offsetWidth === flow.offsetWidth ? stage.offsetHeight : 0;
  }
  let frame;
  function update() {
    frame = 0;
    if (!query.matches || $('main').hidden) return;
    const cover = stickyHeight();
    const base = currentBase();
    jumpButtons[2].hidden = !base;
    let active = 0;
    sections.forEach(([,panel],i) => {
      const target = panel || base;
      if (target && target.getBoundingClientRect().top <= cover + 28) active = i;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight-3) active = sections.length-1;
    jumpButtons.forEach((b,i) => {
      if (i === active) b.setAttribute('aria-current','location');
      else b.removeAttribute('aria-current');
    });
    document.documentElement.style.setProperty('--mobile-cover',cover+'px');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  const sizeObserver = new ResizeObserver(schedule);
  const familyObserver = new MutationObserver(schedule);
  const moved = [];
  function place(node,target) {
    const anchor = document.createComment('desktop position');
    node.before(anchor);
    moved.push([node,anchor]);
    target.append(node);
  }
  const picker = $('.geometryPicker');
  const openList = document.createElement('button');
  openList.id = 'mobileList';
  openList.type = 'button';
  openList.textContent = '查看清单';
  openList.onclick = () => $('#library').click();
  function syncBaseButtons() {
    for (const tabs of baseTabs) {
      const [view,base] = tabs.children;
      view.setAttribute('aria-label','收起底面编辑');
      base.setAttribute('aria-label','展开底面编辑');
    }
  }
  function onFamilyChange() {
    enlarge(false);
    window.scrollTo(0,0);
    schedule();
  }
  // A custom size clears presetName. Keep its original model on the family draft
  // so returning to the draft also restores the correct model and reset target.
  function rememberDraftModel() {
    const name = setupPresetModels.selection;
    if (!state.presetName && catalog()[name]) state.presetName = name;
  }
  function refresh() {
    if (query.matches) {
      flow.id = 'mobileFlow';
      document.body.classList.add('phoneStudio');
      viewer.prepend(stage);
      place(head,stage);
      place(picker,head);
      head.append(tools);
      place(canvas,stage);
      place($('#ftCornerLabels'),stage);
      place($('#modelDimensionBadge'),stage);
      stage.append(jumps);
      settings.prepend(palette);
      for (const selector of ['#materials','.colorHead','#swatches']) place($(selector),palette);
      $('.quickSaveBar').append(openList);
      sidebar.append(views);
      place($('.sidebarViews'),views);
      place($('.rotationControl'),views);
      syncBaseButtons();
      sizeObserver.observe(stage);
      sizeObserver.observe(flow);
      for (const tabs of baseTabs) familyObserver.observe(tabs,{attributes:true,attributeFilter:['hidden']});
      window.addEventListener('scroll',schedule,{passive:true});
      window.addEventListener('hashchange',onFamilyChange);
      $('#geometrySelect').addEventListener('change',rememberDraftModel,true);
      $('#geometrySelect').addEventListener('change',onFamilyChange);
      schedule();
    } else if (moved.length) {
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('hashchange',onFamilyChange);
      $('#geometrySelect').removeEventListener('change',rememberDraftModel,true);
      $('#geometrySelect').removeEventListener('change',onFamilyChange);
      sizeObserver.disconnect();
      familyObserver.disconnect();
      enlarge(false);
      for (const [node,anchor] of moved.splice(0).reverse()) anchor.replaceWith(node);
      for (const el of [stage,tools,views,palette,openList]) el.remove();
      for (const tabs of baseTabs) for (const b of tabs.children) b.removeAttribute('aria-label');
      document.documentElement.style.removeProperty('--mobile-cover');
      flow.removeAttribute('id');
      document.body.classList.remove('phoneStudio');
    }
    if (!$('main').hidden) requestAnimationFrame(draw);
  }
  query.addEventListener('change',refresh);
  if (query.matches) refresh();
}
setupMobileEditor();

// Offline XLSX export. ZIP entries are stored without recompressing the PNGs.
// File names are ASCII. Workbook labels and cell values are UTF-8 XML.
function selectionArchive(files) {
  const encoder = new TextEncoder(), data = [], directory = [];
  const checksum = new Uint32Array(256);
  for (let i=0;i<256;i++) {
    let c=i;
    for (let k=0;k<8;k++) c = c&1 ? (c>>>1)^0xedb88320 : c>>>1;
    checksum[i]=c;
  }
  let pos=0, size=0;
  for (const [path,value] of Object.entries(files)) {
    const name=encoder.encode(path), bytes=typeof value==='string'?encoder.encode(value):value;
    let crc=0xffffffff;
    for (const byte of bytes) crc=checksum[(crc^byte)&255]^(crc>>>8);
    const head=new Uint8Array(30), local=new DataView(head.buffer);
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);
    local.setUint16(12,33,true);
    local.setUint32(14,crc^0xffffffff,true);
    local.setUint32(18,bytes.length,true);local.setUint32(22,bytes.length,true);
    local.setUint16(26,name.length,true);
    data.push(head,name,bytes);
    const record=new Uint8Array(46), central=new DataView(record.buffer);
    central.setUint32(0,0x02014b50,true);
    central.setUint16(4,20,true);
    record.set(head.subarray(4),6);
    central.setUint32(42,pos,true);
    directory.push(record,name);
    pos+=head.length+name.length+bytes.length;
    size+=record.length+name.length;
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,directory.length/2,true);end.setUint16(10,directory.length/2,true);
  end.setUint32(12,size,true);end.setUint32(16,pos,true);
  return new Blob([...data,...directory,end.buffer],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}

function makeSelectionWorkbook(rows) {
  const files={}, xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const office='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const main='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const ns='xmlns="'+main+'" xmlns:r="'+office+'"';
  const esc=s=>String(s??'').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/&/g,'&amp;')
    .replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const rels=items=>xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+
    items.map(([type,path],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+office+'/'+type+'" Target="'+path+'"/>').join('')+'</Relationships>';
  const names=['造型清单','配色明细'];
  files['_rels/.rels']=rels([['officeDocument','xl/workbook.xml']]);
  files['xl/workbook.xml']=xml+'<workbook '+ns+'><sheets>'+names.map((name,i)=>
    '<sheet name="'+name+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>';
  files['xl/_rels/workbook.xml.rels']=rels([['worksheet','worksheets/sheet1.xml'],['worksheet','worksheets/sheet2.xml'],['styles','styles.xml']]);
  const tones=[...new Set(rows.flatMap(d=>d.materials.map(m=>m.hex.slice(1).toUpperCase())))];
  const font=(size,color,bold=false)=>'<font>'+(bold?'<b/>':'')+'<sz val="'+size+'"/><color rgb="FF'+color+'"/><name val="Microsoft YaHei"/></font>';
  const fill=rgb=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+rgb+'"/><bgColor indexed="64"/></patternFill></fill>';
  const fills=['27392F','DEE9D1','F2F4ED','FFFFFF',...tones];
  const style=(fontId,fillId,align='center',num=0)=>
    '<xf fontId="'+fontId+'" fillId="'+fillId+'" borderId="0" numFmtId="'+num+'" xfId="0" applyFont="1" applyFill="1" applyNumberFormat="1" applyAlignment="1">'+
    '<alignment horizontal="'+align+'" vertical="center" wrapText="1"'+(align==='left'?' indent="1"':'')+'/></xf>';
  const formats=[style(0,0),style(1,2,'left'),style(2,3),style(0,4,'left'),style(0,5),style(0,4),
    style(0,5,'center',2),style(0,4,'center',2),style(2,5),style(2,4),...tones.map((_,i)=>style(0,i+6))];
  files['xl/styles.xml']=xml+'<styleSheet xmlns="'+main+'"><fonts count="3">'+font(10,'27392F')+font(15,'FFFFFF',true)+font(10,'263B27',true)+
    '</fonts><fills count="'+(2+fills.length)+'"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
    fills.map(fill).join('')+'</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'+
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+formats.length+'">'+formats.join('')+
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';

  const pictureRels=[], anchors=[];
  rows.forEach((d,i)=>{
    if(!d.image)return;
    const n=pictureRels.length+1, path='media/volume'+n+'.png';
    files['xl/'+path]=Uint8Array.from(atob(d.image.split(',')[1]),ch=>ch.charCodeAt(0));
    pictureRels.push(['image','../'+path]);
    // The image and its row move together under filtering and sorting.
    const point=(which,col,row,x,y)=>'<xdr:'+which+'><xdr:col>'+col+'</xdr:col><xdr:colOff>'+x*9525+'</xdr:colOff><xdr:row>'+row+
      '</xdr:row><xdr:rowOff>'+y*9525+'</xdr:rowOff></xdr:'+which+'>';
    anchors.push('<xdr:twoCellAnchor>'+point('from',1,i+3,9,6)+point('to',1,i+3,135,90)+
      '<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="'+n+'" name="Volume '+n+'" descr="'+esc(d.name)+'"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr>'+
      '<xdr:blipFill><a:blip r:embed="rId'+n+'"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>'+
      '<xdr:spPr><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:twoCellAnchor>');
  });
  if(anchors.length) {
    files['xl/worksheets/_rels/sheet1.xml.rels']=rels([['drawing','../drawings/drawing1.xml']]);
    files['xl/drawings/_rels/drawing1.xml.rels']=rels(pictureRels);
    files['xl/drawings/drawing1.xml']=xml+'<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" '+
      'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="'+office+'">'+anchors.join('')+'</xdr:wsDr>';
  }
  const types={'workbook.xml':'spreadsheetml.sheet.main','styles.xml':'spreadsheetml.styles',
    'worksheets/sheet1.xml':'spreadsheetml.worksheet','worksheets/sheet2.xml':'spreadsheetml.worksheet'};
  if(anchors.length)types['drawings/drawing1.xml']='drawing';
  files['[Content_Types].xml']=xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'+
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+
    '<Default Extension="png" ContentType="image/png"/>'+Object.entries(types).map(([path,type])=>
      '<Override PartName="/xl/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.'+type+'+xml"/>').join('')+'</Types>';

  // User-entered names always use inline strings, including text starting with =, +, - or @.
  const letter=i=>String.fromCharCode(65+i);
  // Only column H has formulas. Never interpret product names as formulas.
  function quantityCell(ref,expression,count) {
    return {ref,expression,count};
  }
  function row(r,values,height,format) {
    return '<row r="'+r+'" ht="'+height+'" customHeight="1">'+values.map((v,i)=>{
      const ref=letter(i)+r, s=typeof format==='function'?format(i):format;
      const value=typeof v==='object' && v?.ref===ref && ref[0]==='H'
        ? '><f>'+v.expression+'</f><v>'+v.count+'</v>'
        : Number.isFinite(v)?'><v>'+v+'</v>':' t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>';
      return '<c r="'+ref+'" s="'+s+'"'+value+'</c>';
    }).join('')+'</row>';
  }
  function sheet(n,caption,head,widths,body,summary) {
    const end=letter(widths.length-1);
    files['xl/worksheets/sheet'+n+'.xml']=xml+'<worksheet '+ns+'><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'+
      '<sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/>'+
      '<selection pane="bottomLeft" activeCell="A4" sqref="A4"/></sheetView></sheetViews><cols>'+
      widths.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+
      row(1,['Matter holds     /     '+names[n-1]],34,1)+row(2,[caption],26,3)+row(3,head,30,2)+body.join('')+(summary||'')+
      '</sheetData><autoFilter ref="A3:'+end+(body.length+3)+'"/><mergeCells count="2"><mergeCell ref="A1:'+end+'1"/><mergeCell ref="A2:'+end+'2"/></mergeCells>'+
      '<pageMargins left="0.3" right="0.3" top="0.45" bottom="0.45" header="0.2" footer="0.2"/>'+
      '<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>'+
      (n===1 && anchors.length?'<drawing r:id="rId1"/>':'')+'</worksheet>';
  }
  const total=rows.reduce((sum,d)=>sum+d.qty*d.count,0);
  const summary=rows.map((d,i)=>{
    const dimensions=[d.p.length,d.p.depth,d.p.height].map(x=>Number(x.toFixed(2)));
    const pieces=quantityCell('H'+(i+4),'E'+(i+4)+'*G'+(i+4),d.qty*d.count);
    return row(i+4,[i+1,d.image?'':'无预览',d.name,d.shape,d.qty,d.unit,d.count,pieces,...dimensions,
      d.colors.map(m=>m.title).join(' + '),d.finish,[d.group,d.notes].filter(Boolean).join('\n')],72,
      col=>(col>=8&&col<=10?6:col===2||col===7?8:4)+i%2);
  });
  const sum=quantityCell('H'+(rows.length+4),'SUM(H4:H'+(rows.length+3)+')',total);
  const sumRow=row(rows.length+4,['合计','',rows.length+' 款','','','','',sum,'','','','','',''],26,2);
  sheet(1,'镜像组按单件尺寸列示，套装按主件尺寸列示。各组件尺寸见组合说明，具体色号见配色明细。',
    ['序号','预览','型号','造型','数量','单位','每组件数','总件数','底边长 (cm)','进深 (cm)','高度 (cm)','配色','表面','组合说明'],
    [9,21,21,17,10,10,13,12,16,15,14,23,22,34],summary,sumRow);
  const detail=[];
  rows.forEach((d,i)=>d.materials.forEach(m=>{
    const hex=m.hex.slice(1).toUpperCase();
    detail.push(row(detail.length+4,[i+1,d.name,d.shape,m.label,'',m.title,m.code,'#'+hex,m.finish],25,
      col=>col===4?10+tones.indexOf(hex):4+i%2));
  }));
  sheet(2,'序号对应造型清单。色块和 HEX 用于屏幕预览，实物配色以标准色卡为准。',
    ['序号','型号','造型','面 / 区域','色块','颜色','标准色号 / 色卡','HEX','表面'],[10,24,20,17,12,20,25,17,24],detail);
  return selectionArchive(files);
}

// Shared representation for the selection dialog and the two Excel worksheets.
function selectedQuantity(item) {
  return Number.isInteger(item.quantity) && item.quantity > 0 ? item.quantity : 1;
}
function piecesPerUnit(p) {
  if (isFT(p) && p.ftSet) return FT_COMPONENTS.length;
  return sjPairEnabled(p) || snPairEnabled(p) || aePairEnabled(p) ||
    (isPE(p) && p.pePair) || (isTO(p) && p.toSet) ? 2 : 1;
}
function selectionDetails(item) {
  const p = item.params, count = piecesPerUnit(p), qty = selectedQuantity(item);
  const unit = count > 1 ? '组' : '件';
  const shape = isTO(p) && p.toSet ? '折角四棱锥' : shapeName(p);
  const model = displayPresetName(p) || item.sourceModel;
  let name = model || (item.kind === 'selection' ? '自定义' : item.name);
  if (sjPairEnabled(p) && name === 'SJ-1') name += '(double)';
  if (model && !p.presetName) name += ' · 自定义';
  const group = count === 1 ? '' : isFT(p) ? '三件套' : isTO(p) ? '双件套' : '镜像双件';
  const sizeLabel = count === 1 ? '' : group === '镜像双件' ? '单件' : '主件';
  const parts = isFT(p) && p.ftSet ? FT_COMPONENTS.map(c => [c.name,ftComponentState(p,c)]) :
    isTO(p) && p.toSet ? ['TO-1','TO-2'].map(n => [n,toComponentState(p,n)]) : [];
  const notes = parts.length ? parts.map(([n,part]) => n+'  '+formatModelSize(part)).join('\n') :
    group ? '左右镜像各 1 件' : '';
  const face = id => p.faces?.[id] || {color:p.color,finish:'sand'};
  const unique = list => [...new Set(list)];
  const ids = faceIds(p);
  const finish = unique(ids.map(i => finishName(face(i).finish))).join(' / ');
  const materials = [];
  function add(label,hex,surface) {
    hex = /^#[a-f0-9]{6}$/i.test(hex) ? hex.toLowerCase() : p.color;
    const entry = standardPalette.find(c => c[2] === hex);
    const title = colorName(hex).split(' / ')[0];
    materials.push({label,hex,title,code:entry?.[1]||'',finish:surface});
  }
  if (isRegionalPoly(p) && p.snMode === 'two-tone') {
    const main = isAR(p) || isRI(p) || isPE(p);
    add(main ? '主面' : '顶面',p.snColors?.top || regionalDefaults(p).top,finish);
    add(main ? '侧面' : '周边',p.snColors?.edge || regionalDefaults(p).edge,finish);
  } else if (isTA(p) && ids.every(i => face(i).pattern === 'ta-original')) {
    add('宽端',p.taSplitColors?.base || '#121212',finish);
    add('尖端',p.taSplitColors?.tip || '#f5f5f5',finish);
  } else {
    for (const i of ids) {
      const f = face(i), label = String.fromCharCode(64+i)+' 面';
      if (isTA(p) && f.pattern === 'ta-original') {
        add(label+'宽端',p.taSplitColors?.base || '#121212',finishName(f.finish));
        add(label+'尖端',p.taSplitColors?.tip || '#f5f5f5',finishName(f.finish));
      } else add(label,f.wood ? '#e5d8bd' : f.color,finishName(f.finish));
    }
  }
  const colors = unique(materials.map(m => m.hex)).map(hex => materials.find(m => m.hex===hex));
  return {item,p,name,shape,qty,unit,count,group,notes,sizeLabel,materials,colors,finish};
}

// One private WebGL buffer for the entire list. No canvas snapshots or images in localStorage.
function selectionRenderer() {
  const surface = document.createElement('canvas'), gpu = {};
  let context, lastStage;
  const thumbnails = new WeakMap();
  function render(p,width,height,view,stage) {
    if (!context) {
      context = surface.getContext('webgl',{alpha:false,antialias:true});
      if (!context) throw Error('No WebGL');
      initializeShellGL(context,gpu);
    }
    if (context.isContextLost()) throw Error('WebGL context lost');
    if (surface.width !== width) surface.width = width;
    if (surface.height !== height) surface.height = height;
    context.viewport(0,0,width,height);
    // Geometry helpers use the editor's globals. Scope a copy to this synchronous draw only.
    const original = [state,selectedFace,yaw,pitch,zoom,w,h];
    try {
      state = JSON.parse(JSON.stringify(p));
      selectedFace = 0;
      ensureFaces();
      state.radius = standardEdgeRadius(state);
      const camera = view || defaultPerspective();
      stage.camera=camera;
      yaw = camera.yaw; pitch = camera.pitch; zoom = .87;
      w = width; h = height;
      if (lastStage !== stage) stage.shell = null;
      lastStage = stage;
      paintShellGL(context,gpu,stage);
      return surface;
    } finally {
      [state,selectedFace,yaw,pitch,zoom,w,h] = original;
    }
  }
  surface.addEventListener('webglcontextlost',event => event.preventDefault());
  surface.addEventListener('webglcontextrestored',()=>{context=null;lastStage=null;});
  return {
    thumbnail(p) {
      if (!thumbnails.has(p)) {
        const picture = render(p,384,256,null,{mobile:true}).toDataURL('image/png');
        if (!picture.startsWith('data:image/png;base64,')) throw Error('Image encoding failed');
        thumbnails.set(p,picture);
      }
      return thumbnails.get(p);
    },
    draw(p,view,stage,canvas) {
      const result = render(p,canvas.width,canvas.height,view,stage);
      canvas.getContext('2d').drawImage(result,0,0);
    },
    release(){lastStage=null;}
  };
}

const selectionDialog = (() => {
  const dialog = $('#saved'), renderer = selectionRenderer();
  const svg = paths => '<svg width="20" height="20" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths+'"/></svg>';
  const icons = {
    download:svg('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'),
    expand:svg('M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5'),
    plus:svg('M5 12h14M12 5v14'),minus:svg('M5 12h14'),
    back:svg('M19 12H5m6 6-6-6 6-6'), close:svg('M6 6l12 12 M6 18 18 6'),
    reset:svg('M4 10a8 8 0 1 1 1 7M4 4v6h6')
  };
  const element = (tag,css,text) => {
    const e=document.createElement(tag);
    if (css) e.className=css;
    if (text !== undefined) e.textContent=text;
    return e;
  };
  function button(css,label,action,icon) {
    const b=element('button',css);
    b.type='button';
    if (icon) {b.innerHTML=icon;b.setAttribute('aria-label',label);b.title=label;}
    else b.textContent=label;
    b.onclick=action;
    return b;
  }
  dialog.className='selectionDialog';
  dialog.setAttribute('aria-labelledby','selectionTitle');
  const header=element('div','selHead'), title=element('h2'), total=element('div','selTotal');
  const list=element('div','selList'), foot=element('div','selFoot'), status=element('span','selStatus');
  const back=button('selIcon','返回我的选择',backToList,icons.back);
  const resetView=button('selReset','复位视角',null,icons.reset);
  resetView.append(element('span','','复位'));
  const close=button('selIcon','关闭',()=>dialog.close(),icons.close);
  const download=button('selDownload','导出 Excel',exportList);
  download.insertAdjacentHTML('afterbegin',icons.download);
  title.id='selectionTitle';total.id='selectionTotal';close.id='close';list.id='savedList';download.id='exportExcel';
  total.setAttribute('aria-live','polite');
  status.setAttribute('role','status');
  header.append(back,title,resetView,close);
  foot.append(total,status,download);
  dialog.replaceChildren(header,list,foot);
  let observer, selected, scroll=0, focused, previewFrame=0, generation=0;
  function clearPreview() {
    cancelAnimationFrame(previewFrame);
    observer?.disconnect();
    renderer.release();
    resetView.onclick=null;
    selected=null;
    generation++;
  }
  function backToList() {
    clearPreview();
    showList();
    list.scrollTop=scroll;
    focused?.focus({preventScroll:true});
  }
  dialog.addEventListener('cancel',e=>{if(selected){e.preventDefault();backToList();}});
  dialog.addEventListener('close',clearPreview);
  function edit(d) {
    dialog.close();
    state=JSON.parse(JSON.stringify(d.p));
    if (!state.presetName && d.item.sourceModel) state.presetName=d.item.sourceModel;
    restorePresetSelection();
    selectedFace=0;
    updateGeometryUI();
    const camera=defaultPerspective();
    yaw=camera.yaw;pitch=camera.pitch;zoom=1;
    sync();
    window.scrollTo(0,0);
  }
  function swatch(m) {
    const s=element('i','selColor');
    s.style.backgroundColor=m.hex;
    s.title=m.title+' · '+m.hex.toUpperCase();
    return s;
  }
  function heading(d) {
    const box=element('div','selDescription');
    const top=element('div','selModel');
    top.append(element('strong','',d.name),element('span','',d.shape));
    const size=element('p','selSize',[d.sizeLabel,formatModelSize(d.p)].filter(Boolean).join('  '));
    if(d.group)top.append(element('span','selSet',d.group));
    box.append(top,size);
    return box;
  }
  function showPreview(d,trigger) {
    scroll=list.scrollTop;
    focused=trigger;
    generation++;
    selected=d;
    back.hidden=false;
    title.textContent='造型预览';
    list.classList.add('showingPreview');
    const body=element('div','selDetail'), stage=element('div','selStage');
    const display=element('canvas');
    resetView.hidden=false;
    resetView.onclick=()=>{view=null;redraw();};
    display.setAttribute('aria-label',d.name+' 三维预览，拖动或按方向键旋转');
    display.tabIndex=0;
    const tip=element('span','selRotate','拖动旋转');
    stage.append(display,tip);
    const info=heading(d);
    if(d.notes && d.group!=='镜像双件')info.append(element('p','selNote',d.notes));
    const details=element('div','selBreakdown');
    for(const m of d.materials) {
      const line=element('div','selMaterial');
      line.append(element('span','',m.label),swatch(m),element('b','',m.title),element('span','',m.finish));
      details.append(line);
    }
    info.append(details,button('selEdit','继续编辑',()=>edit(d)));
    body.append(stage,info);
    list.replaceChildren(body);list.scrollTop=0;
    back.focus({preventScroll:true});
    let view=null, start, scene={mobile:true};
    function redraw() {
      cancelAnimationFrame(previewFrame);
      previewFrame=requestAnimationFrame(()=>{
        if(selected!==d) return;
        const rect=display.getBoundingClientRect(), factor=Math.min(2,window.devicePixelRatio||1);
        if(!rect.width||!rect.height)return;
        const wide=Math.round(rect.width*factor), tall=Math.round(rect.height*factor);
        if (display.width!==wide || display.height!==tall) {display.width=wide;display.height=tall;}
        try {
          renderer.draw(d.p,view,scene,display);
          if (!view) view=scene.camera;
        } catch {
          tip.textContent='预览暂不可用';
          resetView.hidden=true;
        }
      });
    }
    function turn(dx,dy) {
      if (!view) return;
      view={yaw:view.yaw+dx,pitch:Math.max(-1.3,Math.min(1.55,view.pitch+dy))};
      redraw();
    }
    display.onpointerdown=e=>{
      display.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY];
    };
    display.onpointermove=e=>{
      if(!start)return;
      turn((e.clientX-start[0])*.012,(e.clientY-start[1])*.009);
      start=[e.clientX,e.clientY];
    };
    display.onpointerup=display.onpointercancel=display.onlostpointercapture=()=>{start=null;};
    display.onkeydown=e=>{
      const dir={ArrowUp:[0,-.18],ArrowDown:[0,.18],ArrowLeft:[-.18,0],ArrowRight:[.18,0]}[e.key];
      if (dir) {e.preventDefault();turn(...dir);}
    };
    observer=new ResizeObserver(redraw);observer.observe(stage);redraw();
  }
  function updateTotals() {
    total.replaceChildren(element('b','',saved.length+' 款'),document.createTextNode('  ·  共 '+selectionCount()+' 件'));
    download.disabled=!saved.length;
    status.textContent='';
  }
  function rowFor(d,jobs) {
    const row=element('article','selRow');
    const preview=button('selThumbnail','预览 '+d.name,()=>showPreview(d,preview),icons.expand);
    const picture=element('img');
    picture.alt='';
    preview.prepend(picture);
    jobs.push(()=>{
      if(!preview.isConnected)return;
      try {picture.src=renderer.thumbnail(d.p);}
      catch {preview.replaceChildren(element('span','','预览暂不可用')); preview.disabled=true;}
    });
    const info=heading(d);
    const tones=element('p','selTones');
    const names=element('span','selToneNames',d.colors.map(c=>c.title).join(' + '));
    for (const m of d.colors) tones.append(swatch(m));
    tones.append(names);
    info.append(tones,element('p','selFinish',d.finish));
    const actions=element('div','selActions');
    const qty=element('div','selQuantity');
    const minus=button('','减少 '+d.name+' 数量',()=>change(-1),icons.minus);
    const value=element('span','');
    const plus=button('','增加 '+d.name+' 数量',()=>change(1),icons.plus);
    function update(){
      value.textContent=d.qty+' '+d.unit;
      minus.disabled=d.qty<=1;
    }
    function change(delta) {
      const quantity=Math.max(1,d.qty+delta);
      const next={...d.item,quantity};
      if(persist(saved.map(x=>x===d.item?next:x))) {
        d.qty=quantity; d.item=next;update();updateTotals();
      } else status.textContent='数量未保存';
    }
    update();qty.append(minus,value,plus);
    const more=element('div','selMore');
    const remove=button('selRemove','移除',()=>{
      if (!persist(saved.filter(x=>x!==d.item))) {status.textContent='移除失败';return;}
      row.remove();
      updateTotals();
      if(!saved.length) showList();
    });
    remove.setAttribute('aria-label','移除 '+d.name);
    more.append(button('selEdit','继续编辑',()=>edit(d)),remove);
    actions.append(qty,more);
    row.append(preview,info,actions);
    return row;
  }
  function showList() {
    back.hidden=true;
    resetView.hidden=true;
    list.classList.remove('showingPreview');
    title.replaceChildren(document.createTextNode('我的选择'),element('small','','My Selection'));
    list.replaceChildren();
    updateTotals();
    if(!saved.length) {
      const empty=element('div','selEmpty');
      empty.append(element('strong','','还没有选择造型'),element('p','','在编辑器里选好型号和配色，再点「加入我的选择」。'),
        button('selEdit','返回编辑器',()=>dialog.close()));
      list.append(empty);
      return;
    }
    const jobs=[], token=++generation;
    for (const item of saved.slice().reverse()) list.append(rowFor(selectionDetails(item),jobs));
    let n=0;
    function next(){
      if(token!==generation || !dialog.open)return;
      jobs[n++]();
      if(n<jobs.length)requestAnimationFrame(next);
      else renderer.release();
    }
    requestAnimationFrame(next);
  }
  function exportList() {
    if (!saved.length) return;
    try {
      const rows=saved.slice().reverse().map(selectionDetails);
      let missing=0;
      for (const row of rows) {
        try { row.image=renderer.thumbnail(row.p); }
        catch { missing++; }
      }
      const workbook=makeSelectionWorkbook(rows);
      const url=URL.createObjectURL(workbook);
      const a=element('a');
      const now=new Date();
      const date=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
      a.href=url;a.download='Matter-holds_我的选择_'+date+'.xlsx';
      dialog.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
      status.textContent=missing?'有 '+missing+' 款缺少预览图，已导出明细':'已生成 Excel';
    } catch(e) {
      console.error('Selection export failed',e);
      status.textContent='导出失败，请重试';
    }
  }
  return {openList(){clearPreview();showList();requestAnimationFrame(()=>{if(!selected)list.scrollTop=0;});}};
})();

// Pencil studies use the same unmodified, single-piece presets as the editor.
// Read A1h directly, so the mark never changes when the editor draft changes.
function entryPyramidCorners() {
  const {length:l, depth:d, height:h, apex} = TRI_STANDARD_PRESETS.A1h;
  return [[-l/2,-d/2,0],[l/2,-d/2,0],[0,d/2,0],[0,d*(apex/100-.5),h]];
}

// Spin the A1h mesh about its base normal. The viewing angle and light stay fixed.
function projectEntryPyramid(turn = 0) {
  const size = 135, scale = size / TRI_STANDARD_PRESETS.A1h.length;
  const yaw = Math.PI/18 - turn, cos = Math.cos(yaw), sin = Math.sin(yaw);
  const centerY = -TRI_STANDARD_PRESETS.A1h.depth/6;
  const rotated = entryPyramidCorners().map(([a,b,c]) => {
    const x = a*cos-(b-centerY)*sin, y = a*sin+(b-centerY)*cos;
    const z = c*Math.cos(.16)-x*Math.sin(.16);
    return [x*Math.cos(.16)+c*Math.sin(.16),
      y*Math.cos(.19)+z*Math.sin(.19), z*Math.cos(.19)-y*Math.sin(.19)];
  });
  const vertices = rotated.map(([x,y]) => [80+x*scale, 80-y*scale]);
  const tip = 3;
  const panels = [0,1,2].map(i => {
    const j = (i+1)%tip;
    const relative = p => p.map((v,k) => v - rotated[i][k]);
    const n = ftCross(relative(rotated[j]), relative(rotated[tip]));
    const light = ftDot(n, [-.56,.72,.41])/Math.hypot(...n);
    return [[i,j,tip], Math.max(.08, Math.min(.97,.59-.65*light))];
  });
  return {vertices,panels,tip,size};
}

// Faint panel grid and fixing holes continue to the edges of the paper.
// The spacing is square at every aspect ratio, with less ink under the title.
function drawEntryGrid(ctx, w, h, narrow) {
  const step = narrow ? 26 : 38;
  const columns = Math.ceil(w/step/2), rows = Math.ceil(h/step/2);
  const ink = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.min(w,h)*.67);
  ink.addColorStop(0,'rgba(103,86,63,.035)');
  ink.addColorStop(.46,'rgba(103,86,63,.095)');
  ink.addColorStop(1,'rgba(103,86,63,.35)');
  ctx.save();
  ctx.fillStyle = ctx.strokeStyle = ink;
  // Keep the seams legible at smaller scales without darkening the holes.
  ctx.lineWidth = 1.14;
  ctx.globalAlpha = .84;
  const pitch = narrow ? 6 : 8;
  for (let col=-columns; col<=columns; col++) {
    const x = w/2 + (col+.5)*step;
    if (col%pitch) continue;
    ctx.beginPath();
    ctx.moveTo(x+1,0);
    ctx.quadraticCurveTo(x-2,h*.42,x+1,h);
    ctx.stroke();
  }
  for (let row=-rows; row<=rows; row++) {
    const y = h/2 + (row-.5)*step;
    if ((row-2)%pitch) continue;
    ctx.beginPath();
    ctx.moveTo(0,y-1);
    ctx.quadraticCurveTo(w*.6,y+2,w,y-.5);
    ctx.stroke();
  }
  for (let col=-columns; col<=columns; col++) {
    for (let row=-rows; row<=rows; row++) {
      const d = Math.sin(col*13 + row*7.3);
      const r = (narrow ? .88 : 1.17) + d*.12;
      ctx.globalAlpha = .76 + d*.18;
      ctx.beginPath();
      ctx.ellipse(w/2+col*step+d*.55,h/2+row*step-d*.35,r,r*.92,d,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawEntryWall(canvas) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const narrow = w/h <= 1.2;
  const scale = narrow ? Math.min(w/400,h/840) : Math.min(w/1600,h/900);
  const resolution = Math.min(2.25, Math.max(1.5, window.devicePixelRatio || 1), 3600/Math.max(w,h));
  canvas.width = Math.round(w*resolution);
  canvas.height = Math.round(h*resolution);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale*resolution, scale*resolution);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  drawEntryGrid(ctx,w/scale,h/scale,narrow);
}

// Draw pencil strokes just once in each face's own coordinate system. The
// perspective and light can then change without the grain flickering.
function entryPencilFace(index) {
  const texture = document.createElement('canvas');
  texture.width = 420;
  texture.height = 240;
  const ctx = texture.getContext('2d');
  ctx.scale(3,3);
  const wash = ctx.createLinearGradient(0,0,70,80);
  wash.addColorStop(0,'#504c4052');
  wash.addColorStop(1,'#504c4012');
  ctx.fillStyle = wash;
  ctx.fillRect(0,0,140,80);
  let seed = 2049 + index;
  const random = () => (seed = (Math.imul(seed,1664525)+1013904223) >>> 0)/4294967296;
  ctx.strokeStyle = '#504c40';
  ctx.translate(70,40);
  ctx.rotate([.86,-.64,.46][index]);
  for (let pass=0; pass<2; pass++) {
    for (let y=-82; y<82; y+=.8+random()+pass*.55) {
      for (let x=-96; x<80; x+=25+random()*20) {
        const length = 24 + random()*48;
        ctx.globalAlpha = (.12+random()*.44)/(1+pass*1.35);
        ctx.lineWidth = .36+random()*1.2;
        ctx.beginPath();
        ctx.moveTo(x,y+random()*5);
        ctx.quadraticCurveTo(x+length*.45,y+random()*5,x+length,y+random()*5);
        ctx.stroke();
      }
    }
    ctx.rotate(.61);
  }
  return texture;
}

function drawEntryPyramid(canvas, turn, textures) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const factor = canvas.width/192;
  ctx.setTransform(factor,0,0,factor,16*factor,16*factor);
  ctx.clearRect(-16,-16,192,192);
  ctx.lineCap = ctx.lineJoin = 'round';
  const {vertices, panels, tip, size} = projectEntryPyramid(turn);
  const edges = new Map();
  function polygon(ids) {
    const path = new Path2D();
    path.moveTo(...vertices[ids[0]]);
    for (const id of ids.slice(1)) path.lineTo(...vertices[id]);
    path.closePath();
    return path;
  }
  ctx.save();
  const depth = Math.sqrt(size)*factor;
  ctx.shadowColor = 'rgba(66,53,30,.27)';
  ctx.shadowOffsetX = depth*.26;
  ctx.shadowOffsetY = depth*.56;
  ctx.shadowBlur = depth*.55;
  ctx.fillStyle = '#fcf8ef';
  ctx.fill(polygon([0,1,2]));
  ctx.restore();

  for (const [ids, tone] of panels) {
    const [[ax,ay],[bx,by],[cx,cy]] = ids.map(i => vertices[i]);
    ctx.save();
    ctx.clip(polygon(ids));
    ctx.transform((bx-ax)/140,(by-ay)/140,(cx-(ax+bx)/2)/80,(cy-(ay+by)/2)/80,ax,ay);
    ctx.globalAlpha = tone;
    ctx.drawImage(textures[ids[0]],0,0,140,80);
    ctx.globalAlpha = 1;
    for (const x of [37,103]) {
      ctx.beginPath();
      ctx.ellipse(x,8,1.56,1.8,0,0,Math.PI*2);
      ctx.strokeStyle = 'rgba(64,54,41,.65)';
      ctx.lineWidth = .9;
      ctx.stroke();
      ctx.fillStyle = 'rgba(68,57,40,.33)';
      ctx.fill();
    }
    ctx.restore();
    ids.forEach((i,k) => {
      const j = ids[(k+1)%ids.length], key = Math.min(i,j)+':'+Math.max(i,j);
      if (edges.has(key)) edges.get(key).outer = false;
      else edges.set(key,{from:vertices[i],to:vertices[j],outer:true});
    });
  }

  strokeEntryEdges(ctx, edges, size);
}

// The turning mark and the Collection share the same pencil strokes.
function strokeEntryEdges(ctx, edges, size) {
  let seed = 2049;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const jitter = size => (random() - .5) * size;
  // Extend light construction lines through the real corner positions.
  for (const {from, to, outer} of edges.values()) {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    ctx.save();
    ctx.translate(...from);
    ctx.rotate(Math.atan2(to[1] - from[1], to[0] - from[0]));
    ctx.strokeStyle = '#494534';
    for (let pass = 0; pass < 5; pass++) {
      const guide = pass < 2;
      const over = guide ? Math.min(23, size * .09) : 2;
      ctx.lineWidth = guide ? .69 : (outer ? 1.42 : 1.1) + jitter(.43);
      ctx.globalAlpha = guide ? .16 : .4;
      ctx.beginPath();
      ctx.moveTo(-random() * over, jitter(guide ? 3 : 1.2));
      ctx.quadraticCurveTo(length * .5, jitter(guide ? 5 : 2), length + random() * over, jitter(guide ? 3 : 1.2));
      ctx.stroke();
    }
    ctx.restore();
  }
}

function setupEntryMotion(page, dialog) {
  const button = page.querySelector('.entrySpin');
  const canvas = button.querySelector('canvas');
  const textures = [0,1,2].map(entryPencilFace);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let turning = !reduced.matches, frame = 0, last = null, angle = 0;
  function animate(now) {
    if (last === null) last = now;
    const delta = now-last;
    if (delta >= 1000/36) {
      angle = (angle+Math.min(delta,100)*Math.PI*2/30000) % (Math.PI*2);
      drawEntryPyramid(canvas,angle,textures);
      last = now;
    }
    frame = requestAnimationFrame(animate);
  }
  function syncMotion() {
    const label = turning ? 'Pause rotation' : 'Start rotation';
    button.setAttribute('aria-label',label);
    button.title = label;
    const visible = !page.hidden && !document.hidden && !dialog.open;
    if (turning && visible && !frame) frame = requestAnimationFrame(animate);
    if ((!turning || !visible) && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    }
  }
  drawEntryPyramid(canvas,angle,textures);
  button.onclick = () => { turning = !turning; syncMotion(); };
  reduced.addEventListener('change',() => { turning = !reduced.matches; syncMotion(); });
  document.addEventListener('visibilitychange',syncMotion);
  dialog.addEventListener('close',syncMotion);
  return syncMotion;
}

// Read only the presets available for purchase in the current editor.
function entryFamilies() {
  return [
    ['triangular-pyramid','Triangular Pyramid',TRI_STANDARD_PRESETS],
    ['square-pyramid','Quadrilateral Pyramid',{...SF_STANDARD_PRESETS, ...QUAD_STANDARD_PRESETS}],
    ['ta-wedge','Elongated Triangular Pyramid',TA_STANDARD_PRESETS],
    ['sj-pyramid','Oblique Triangular Pyramid',{'SJ-1':SJ_STANDARD_PRESETS['SJ-1']}],
    ['sn-polyhedron','Hexagonal Volume',SN_STANDARD_PRESETS],
    ['ar-ridge','Ridge Volume',AR_STANDARD_PRESETS],
    ['pe-ridge','Sloped Ridge Volume',PE_STANDARD_PRESETS],
    ['ri-volume','Pentagonal Volume',RI_STANDARD_PRESETS],
    ['to-pyramids','Angular Pyramids',TO_STANDARD_PRESETS],
    ['ft-volume','Sloped Pentagon Volume',FT_STANDARD_PRESETS]
  ];
}

function entryCollection() {
  return '<div class="entryFamilies">'+entryFamilies().map(([shape,label,models]) =>
    `<button type="button" data-family="${shape}">
      <canvas class="entryStudy" width="600" height="354" aria-hidden="true"></canvas>
      <strong>${label}</strong>
      <small>${Object.keys(models).length===1?'1 model':Object.keys(models).length+' models'}</small></button>`
  ).join('')+'</div>';
}

// Use an actual single-piece preset per family, independent of the user's draft.
// The two angles are plan rotation and camera elevation, in degrees.
function entryStudyMesh(shape, models) {
  const [name, yaw, elevation] = {
    'triangular-pyramid': ['A1h', -14, 62],
    'square-pyramid': ['SF-3', -30, 50],
    'ta-wedge': ['TA-1', -47, 28],
    'sj-pyramid': ['SJ-1', 16, 39],
    'sn-polyhedron': ['SN1R', 168, 58],
    'ar-ridge': ['AR-2', 29, 38],
    'pe-ridge': ['PE1L', 166, 50],
    'ri-volume': ['RI-1', 171, 53],
    'to-pyramids': ['TO-1', -12, 61],
    'ft-volume': ['FT-1', 20, 38]
  }[shape];
  const p = {shape, ...models[name]}, vertices = singleMesh(p);
  const profile = SN_PROFILES[p.snProfile] || AR_PROFILES[p.arProfile] ||
    PE_PROFILES[p.peProfile] || RI_PROFILES[p.riProfile] ||
    TO_PROFILES[p.toProfile] || FT_PROFILES[p.ftProfile];
  const tip = vertices.length - 1;
  const panels = profile ? profile.triangles.map(t => t.v || t) :
    Array.from({length:tip}, (_,i) => [i,(i+1)%tip,tip]);
  return {shape, vertices, panels, yaw:yaw*Math.PI/180, elevation:elevation*Math.PI/180};
}

function drawEntryStudy(canvas, mesh, textures) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {vertices, panels, yaw, elevation} = mesh;
  const c = Math.cos(yaw), s = Math.sin(yaw), up = Math.sin(elevation), front = Math.cos(elevation);
  const view = [-s*front,-c*front,up];
  const points = vertices.map(([x,y,z]) => [c*x-s*y, -(s*x+c*y)*up-z*front]);
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
  const scale = Math.min(172/(right-left), 96/(bottom-top));
  const xy = points.map(([x,y]) => [100+(x-(left+right)/2)*scale, 57+(y-(top+bottom)/2)*scale]);
  const edges = new Map(), faces = [], outline = new Path2D();
  for (const ids of panels) {
    const [a,b,d] = ids.map(i => vertices[i]);
    const delta = p => p.map((v,k) => v-a[k]);
    const normal = ftCross(delta(b),delta(d)), length = Math.hypot(...normal);
    if (ftDot(normal,view) < 1e-6) continue;
    const n = normal.map(v => v/length);
    // Remove triangulation diagonals from flat faces and shade each plane once.
    let face = faces.find(f => ftDot(f.n,n) > .99995);
    if (!face) { face = {n, path:new Path2D()}; faces.push(face); }
    for (const path of [face.path,outline]) {
      path.moveTo(...xy[ids[0]]);
      path.lineTo(...xy[ids[1]]);
      path.lineTo(...xy[ids[2]]);
      path.closePath();
    }
    ids.forEach((i,k) => {
      const j = ids[(k+1)%3], key = Math.min(i,j)+':'+Math.max(i,j);
      const edge = edges.get(key);
      if (!edge) edges.set(key, {from:xy[i], to:xy[j], outer:true, face});
      else if (edge.face === face) edges.delete(key);
      else edge.outer = false;
    });
  }
  ctx.scale(canvas.width/200,canvas.height/118);
  ctx.lineCap = ctx.lineJoin = 'round';
  // At this angle all four TA corners form the silhouette. Round its outline
  // in image space, including the end of the ridge, without changing the preset.
  let silhouette = outline;
  if (mesh.shape === 'ta-wedge') {
    silhouette = new Path2D();
    silhouette.moveTo((xy[3][0]+xy[0][0])/2,(xy[3][1]+xy[0][1])/2);
    xy.forEach((point,i) => silhouette.arcTo(...point,...xy[(i+1)%4],i===2?2.6:3.6));
    silhouette.closePath();
  }
  ctx.save();
  ctx.shadowColor = '#49382144';
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 10;
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#fffdf5';
  ctx.fill(silhouette);
  ctx.restore();
  ctx.save();
  if (silhouette !== outline) ctx.clip(silhouette);
  faces.forEach(({n:[x,y,z],path},i) => {
    const light = -.58*(c*x-s*y) + .38*(s*x+c*y) + .72*z;
    const shade = Math.max(.06,Math.min(1,.88-.86*light));
    ctx.save();
    ctx.clip(path);
    ctx.globalAlpha = shade*.3;
    ctx.fillStyle = '#655f4c';
    ctx.fillRect(0,0,200,118);
    ctx.globalAlpha = shade;
    ctx.drawImage(textures[i%3],0,0,200,118);
    ctx.restore();
  });
  if (silhouette !== outline) {
    for (const [key,edge] of edges) if (edge.outer) edges.delete(key);
  }
  strokeEntryEdges(ctx, edges, 112);
  ctx.restore();
  if (silhouette !== outline) {
    ctx.strokeStyle = '#494534cc';
    ctx.lineWidth = 1.25;
    ctx.stroke(silhouette);
    ctx.translate(.4,-.45);
    ctx.strokeStyle = '#49453455';
    ctx.lineWidth = .7;
    ctx.stroke(silhouette);
  }
}

function entryCatalog() {
  const families = entryFamilies();
  const options = families.map(([shape,label]) => `<option value="${shape}">${label}</option>`).join('');
  const groups = families.map(([shape,label,models]) => {
    const items = Object.entries(models).map(([id,model]) => {
      const set = model.pePair || model.snPair || model.aePair || model.toSet || model.ftSet;
      return `<button type="button" data-family="${shape}" data-model="${id}">
        <strong>${id}</strong><span>${formatModelSize(model)}${set?' · set':''}</span></button>`;
    });
    return `<section data-group="${shape}"><h3>${label}</h3>${items.join('')}</section>`;
  });
  return `<div class="entryFilters">
    <select aria-label="Volume family"><option value="">All families</option>${options}</select>
    <input type="search" placeholder="Find a model" aria-label="Find a model"></div>
    <p>Length × depth × height in cm. Select a model to open it in the studio.</p>
    <div class="entryModels">${groups.join('')}<p hidden role="status">No matching models.</p></div>`;
}

function entryMaterials() {
  const palette = standardPalette.map(([,code,color,name]) =>
    `<li><i style="--sample:${color}"></i><span>${name}<small>${code.includes('RAL') || code.includes('806C') ? code : ''}</small></span></li>`
  ).join('');
  return `<ul class="entryPalette">${palette}</ul>
    <h3>Surface finishes</h3><p>Standard sand (80 grit) · Fine sand (120 grit) · Smooth</p>
    <p>Colors may vary on screen. Use a physical swatch for the final match.</p>`;
}

function setupEntryNav(page,dialog,syncMotion) {
  const nav = page.querySelector('.entryNav');
  const menu = nav.querySelector('.entryMenu');
  const content = dialog.querySelector('.entryPanelBody');
  const heading = dialog.querySelector('h2');
  const sections = {collection:entryCollection, catalog:entryCatalog, materials:entryMaterials};
  let destination = null;
  function showMenu(open) {
    nav.classList.toggle('expanded',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  function enter(action) {
    destination = action;
    if (dialog.open) dialog.close();
    location.hash = 'editor';
  }
  $('#homeEnter').onclick = () => enter({family:'triangular-pyramid'});
  nav.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === menu) return showMenu(menu.getAttribute('aria-expanded') !== 'true');
    const section = button.dataset.section;
    if (menu.getAttribute('aria-expanded') === 'true') menu.focus();
    showMenu(false);
    if (!sections[section]) return enter({order:section==='order'});
    heading.textContent = button.textContent.trim();
    content.innerHTML = sections[section]();
    if (section === 'collection') {
      const textures = [0,1,2].map(entryPencilFace);
      for (const [shape,,models] of entryFamilies()) {
        const canvas = content.querySelector('[data-family="'+shape+'"] .entryStudy');
        drawEntryStudy(canvas,entryStudyMesh(shape,models),textures);
      }
    }
    dialog.showModal();
    dialog.scrollTop = 0;
    syncMotion();
  };
  page.addEventListener('click',e => { if (!nav.contains(e.target)) showMenu(false); });
  page.addEventListener('keydown',e => {
    if (e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
      showMenu(false);
      menu.focus();
    }
  });
  dialog.querySelector('.entryClose').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
    }
    const item = event.target.closest('[data-family]');
    if (item) enter(item.dataset);
  });
  content.oninput = () => {
    const family = content.querySelector('select').value;
    const search = content.querySelector('input').value.toLowerCase().trim();
    const list = content.querySelector('.entryModels');
    let count = 0;
    for (const group of list.querySelectorAll('section')) {
      let found = 0;
      for (const item of group.querySelectorAll('button')) {
        item.hidden = !item.dataset.model.toLowerCase().includes(search);
        if (!item.hidden) found++;
      }
      group.hidden = !found || (!!family && family!==group.dataset.group);
      if (!group.hidden) count++;
    }
    list.querySelector('p').hidden = count>0;
    list.scrollTop = 0;
  };

  // Explore selects the triangle family without resetting a previous triangle draft.
  return function followEntryLink(editor) {
    showMenu(false);
    if (dialog.open) dialog.close();
    const target = destination;
    destination = null;
    if (!editor || !target) return;
    if (target.order) return $('#library').click();
    if (!target.family) return;
    const select = $('#geometrySelect');
    if (select.value !== target.family) {
      select.value = target.family;
      select.dispatchEvent(new Event('change'));
    }
    if (!target.model) return;
    if (target.family==='square-pyramid') {
      const kind = QUAD_STANDARD_PRESETS[target.model] ? 'free-quad-pyramid' : 'square-pyramid';
      $('#quadFamilyTabs [data-quad-family="'+kind+'"]').click();
    }
    $('#presetButtons [data-preset="'+target.model+'"]').click();
  };
}

// Keep the graphite texture but make the paper genuinely transparent. Some mobile
// compositors isolate SVG layers, so a multiply blend can leave pale rectangles.
function drawEntryLettering(page, sheet) {
  for (const canvas of page.querySelectorAll('.entryInk')) {
    const {width, height} = canvas;
    const [x, y] = canvas.dataset.crop.split(',').map(Number);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(sheet, x, y, width, height, 0, 0, width, height);
    const image = ctx.getImageData(0, 0, width, height);
    const pixels = image.data;
    for (let i = 0; i < pixels.length; i += 4) {
      const light = (pixels[i] + 2*pixels[i+1] + pixels[i+2]) / 4;
      // The paper is 251–255. Leave headroom for JPEG noise around strokes.
      pixels[i+3] = (248-light) * 255/220;
      pixels[i] = 28;
      pixels[i+1] = 32;
      pixels[i+2] = 27;
    }
    ctx.putImageData(image, 0, 0);
  }
  page.classList.add('hasInk');
}

function setupStudioHome() {
  const page = document.createElement('div');
  page.id = 'studioHome';
  page.lang = 'en';
  page.hidden = true;
  page.innerHTML = `
    <div class="entryBackdrop" aria-hidden="true">
      <canvas class="entryWall"></canvas>
    </div>
    <nav class="entryNav" aria-label="Main">
      <button type="button" class="entryMenu" aria-expanded="false" aria-controls="entryLinks">Menu</button>
      <div id="entryLinks">
        <button type="button" data-section="collection" aria-haspopup="dialog">Collection</button>
        <button type="button" data-section="catalog" aria-haspopup="dialog">Catalog</button>
        <button type="button" data-section="materials" aria-haspopup="dialog">Colors &amp; Finishes</button>
        <button type="button" data-section="studio">Design Studio</button>
      </div>
      <button type="button" data-section="order" aria-haspopup="dialog">Order</button>
    </nav>
    <dialog class="entryPanel" aria-labelledby="entryPanelTitle">
      <div class="entryPanelTop">
        <h2 id="entryPanelTitle"></h2>
        <button type="button" aria-label="Close" class="entryClose" autofocus>×</button>
      </div>
      <div class="entryPanelBody"></div>
    </dialog>
    <main class="entryMain">
      <div class="entryCopy">
        <img id="entryLettering" src="matter-lettering.jpg" alt="" hidden>
        <div class="entrySignature">
          <button class="entrySpin" type="button" aria-label="Pause rotation">
            <canvas class="entryPyramid" width="480" height="480" aria-hidden="true"></canvas>
          </button>
          <h1>
          <span>Matter holds</span>
          <canvas class="entryInk" data-crop="60,24" width="1436" height="342" aria-hidden="true"></canvas>
          </h1>
        </div>
        <p class="entryDescription">
          <span>Choose and design your favorite volume.</span>
          <canvas class="entryInk" data-crop="20,463" width="1506" height="148" aria-hidden="true"></canvas>
        </p>
        <button type="button" id="homeEnter" class="entryButton">
          <span>Explore</span>
          <canvas class="entryInk" data-crop="490,740" width="560" height="248" aria-hidden="true"></canvas>
        </button>
      </div>
    </main>
    <p class="entryCaption"><span>A1h · Triangular Pyramid</span></p>`;
  const sheet = page.querySelector('#entryLettering');
  sheet.addEventListener('load', () => drawEntryLettering(page, sheet), {once: true});
  document.body.append(page);

  const editorHeader = document.querySelector('body>header');
  const editorMain = document.querySelector('body>main');
  editorHeader.querySelector('.brand').href = '#home';
  const wall = page.querySelector('.entryWall');
  const dialog = page.querySelector('.entryPanel');
  const syncMotion = setupEntryMotion(page, dialog);
  const followEntryLink = setupEntryNav(page,dialog,syncMotion);
  let lastDrawing = '';
  function illustrate() {
    if (page.hidden) return;
    const next = [wall.clientWidth, wall.clientHeight, window.devicePixelRatio].join('/');
    if (next === lastDrawing) return;
    drawEntryWall(wall);
    lastDrawing = next;
  }
  new ResizeObserver(illustrate).observe(wall);
  function route() {
    const editor = location.hash === '#editor';
    document.body.classList.toggle('studioHomeRoute', !editor);
    page.hidden = editor;
    editorHeader.hidden = editorMain.hidden = !editor;
    document.title = editor ? 'Matter holds · 造型设计工作台' : 'Matter holds';
    window.scrollTo(0, 0);
    if (!editor && $('#saved').open) $('#saved').close();
    followEntryLink(editor);
    syncMotion();
    if (!editor) illustrate();
    if (editor) requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
      draw();
    });
  }
  window.addEventListener('hashchange', route);
  route();
}
setupStudioHome();
