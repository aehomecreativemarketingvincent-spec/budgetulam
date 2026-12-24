// Every dish from the master catalog, listed once.
// Name|tags. B breakfast, L lunch, D dinner, M merienda, F specialty, I Ilocano, V vegetable, E meat, S seafood, P soup, R dessert
const CATALOG=`
Filipino Garlic Fried Rice|BD
Longganisa with Garlic Rice and Egg|BE
Beef Tapa with Garlic Rice and Egg|BE
Tocino with Garlic Rice and Egg|BE
Filipino Milkfish Breakfast Meal|BS
Hotdog with Garlic Rice and Egg|BE
Corned Beef with Garlic Rice and Egg|BE
Pork Adobo with Rice|BE
Fried Bangus with Rice|BS
Fried Daing with Rice|BS
Fried Dried Fish with Rice|BS
Filipino Chicken Adobo|BLDE
Sardines with Rice|BDS
Fried Egg with Garlic Rice|B
Scrambled Eggs with Tomatoes and Rice|B
Filipino Pork Sausage with Rice|BE
Champorado (Chocolate Rice Porridge)|BDR
Arroz Caldo|BDMEP
Chicken Lugaw|BEP
Goto|BDMEP
Plain Lugaw with Boiled Egg|BDP
Tokwa with Soy-Garlic Sauce and Rice|B
Tortang Talong|BLDV
Filipino Corned Beef Omelette|BE
Vegetable Omelette with Rice|BV
Pandesal with Butter|B
Pandesal with Cheese|B
Pandesal with Peanut Butter|B
Pandesal with Scrambled Egg|B
Filipino Cheese Bread|BM
Spanish Bread|BM
Ensaymada|BM
Pan de Coco|BM
Monay|BM
Puto|BM
Bibingka|BM
Suman with Hot Chocolate|BM
Banana Pancakes|B
Filipino Hot Chocolate|BM
Banana Oatmeal|B
Pork Adobo|LDE
Adobong Sitaw|LV
Adobong Kangkong|LV
Pork Sinigang|LDEP
Fish Sinigang|LSP
Chicken Tinola|LDEP
Pork Menudo|LDE
Chicken Afritada|LDE
Pork Giniling|LDE
Ginisang Monggo|LDVP
Ginisang Sayote with Pork|LE
Ginisang Sayote|DV
Ginisang Pechay|LDV
Ginisang Repolyo|LDV
Ginisang Ampalaya with Egg|LV
Ginisang Upo with Shrimp|LVS
Pinakbet|LV
Dinengdeng|LVI
Paksiw na Isda|LDS
Fried Tilapia|LDS
Fried Galunggong|LDS
Fried Bangus|LDS
Sarciadong Isda|LDS
Tortang Giniling|LDE
Filipino Vegetable Lumpia|LDV
Lumpiang Shanghai|LME
Tokwa't Baboy|LDE
Pork Bistek Tagalog|LDE
Chicken Curry|LDE
Pork Pochero|LDE
Beef Nilaga|LDEP
Chicken Sopas|LDMEP
Pancit Canton|LDM
Pancit Bihon|LDM
Pancit Guisado|L
Pancit Palabok|LS
Filipino Spaghetti|LME
Fried Chicken|LE
Pork BBQ|LDE
Kare-Kare|LDFE
Beef Caldereta|LDFE
Pork Caldereta|LFE
Laing|LDFV
Bicol Express|LDFE
Bopis|LFE
Dinuguan|LFE
Paksiw na Lechon|LFE
Chicken Inasal|LDFE
Inihaw na Liempo|LFE
Inihaw na Bangus|LDFS
Lechon Kawali|LDFE
Crispy Pata|LFE
Pork Sisig|LFE
Chicken Sisig|LFE
Sinampalukang Manok|LFEP
Bulalo|LDFEP
Batchoy|LMFEP
Pancit Molo|LMFEP
Kansi|LFEP
Ilocano Pinakbet|LIV
Dinengdeng with Grilled Fish|LIVS
Ilocano Bagnet|LIE
Poqui-Poqui|LIV
Igado|LIE
Pinapaitan|LIEP
Ilocano Longganisa|LIE
Warek-Warek|LIE
Sinanglaw|LIEP
Dinakdakan|LIE
Inabraw|LIV
Kilawen|LI
Insarabasab|LIE
Ilocano Sinigang|LIP
Grilled Eggplant with Tomato and Onion|LIV
Egg Drop Soup|DP
Filipino Vegetable Soup|DVP
Misua with Patola and Meatballs|DEP
Tuna Omelette with Rice|DS
Fried Egg with Tomatoes and Rice|D
Chicken Fried Rice|DE
Vegetable Fried Rice|DV
Fish Balls|MS
Squid Balls|MS
Kikiam|M
Tempura|MS
Kwek-Kwek|M
Tokneneng|M
Isaw|ME
Betamax|ME
Adidas|ME
Banana Cue|M
Kamote Cue|M
Turon|M
Maruya|M
Camote Fries|M
Cheese Sticks|M
Dynamite Lumpia|M
Lumpiang Togue|MV
Calamares|MS
Fried Siomai|M
Puto Cheese|M
Puto Bumbong|M
Suman|M
Suman sa Lihiya|M
Suman Malagkit|M
Biko|M
Sapin-Sapin|M
Kutsinta|M
Palitaw|M
Maja Blanca|M
Pichi-Pichi|M
Cassava Cake|M
Carioca|M
Kalamay|M
Espasol|M
Tupig|M
Nilupak|M
Puto Maya|M
Pandesal|M
Kababayan Bread|M
Filipino Egg Pie|M
Pianono|M
Hopia|M
Banana Bread|M
Coconut Bread|M
Cheese Roll|M
Pan de Regla|M
Tasty Bread with Peanut Butter|M
Halo-Halo|MR
Mais con Yelo|MR
Saging con Yelo|MR
Leche Flan|MR
Ube Halaya|MR
Ginataang Bilo-Bilo|MR
Ginataang Mais|MR
Buko Pandan|MR
Fruit Salad|MR
Banana in Coconut Milk|MR
Minatamis na Saging|MR
Taho|MR
Ice Scramble|MR
Sorbetes|MR
Buko Juice|M
Siomai|M
Siopao|M
Empanada|M
Ilocos Empanada|MI
Beef Mami|MEP
Chicken Mami|MEP
Lomi|MP
Sinigang na Hipon|SP
Ginisang Upo|V
Ginisang Kangkong|V
Misua Soup|P
`.trim().split("\n").map(l=>{const[name,tags]=l.split("|");return{name,tags}}).filter(x=>x.tags!=="SKIP");
// Catalog names that already have a recipe under another name.
const ALIAS={"Pork Giniling":"Ground Pork Stew","Fried Tilapia":"Fried Tilapia with Tomato Salad",
 "Paksiw na Isda":"Paksiw na Bangus (Vinegar-Braised Milkfish)","Poqui-Poqui":"Poqui-Poqui (Ilocano Eggplant Scramble)","Dinakdakan":"Pork Dinakdakan",
 "Ilocano Bagnet":"Bagnet with Tomato-Onion Relish","Ginisang Sardinas":"Sardines with Rice"};
