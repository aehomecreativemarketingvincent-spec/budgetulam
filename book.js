// Full cookbook recipes. Loaded after data.js. Quantities are for the stated yield.
// Sample ingredient prices: [name, unit, pesos per unit, smallest amount you can buy]
Object.assign(ING,{
 tapa:["Beef sirloin for tapa","kg",460,0.25],cornedbeef:["Canned corned beef","can",45,1],porksausage:["Skinless pork longganisa","pc",12,2],
 daing:["Daing na bangus (marinated milkfish)","kg",260,0.5],tripe:["Beef tripe","kg",260,0.25],glut:["Glutinous rice","kg",80,0.25],riceflour:["Rice flour","kg",80,0.25],
 salt:["Salt","kg",30,0.1],pepper:["Ground black pepper","kg",700,0.01],butter:["Butter or margarine","kg",300,0.1],yeast:["Instant yeast","kg",600,0.011],
 bakingpowder:["Baking powder","kg",220,0.05],crumbs:["Breadcrumbs","kg",120,0.1],coconutmeat:["Grated coconut","kg",100,0.25],peanutbutter:["Peanut butter","kg",260,0.25],
 springonion:["Spring onion","bundle",15,1],bayleaf:["Bay leaves","pack",10,1],bananaleaf:["Banana leaves","bundle",20,1],brownsugar:["Brown sugar","kg",80,0.25]});
const PACK={cheese:"1 pack is about 165 g",bread:"1 pack is about 450 g",oats:"1 pack is about 400 g",cocoa:"1 pack is about 10 tablea",coconut:"1 pack is about 200 mL",bayleaf:"1 pack is about 5 g"};
const BOOK=[];
// name, Filipino name, meals, cuisine, servings, prep min, cook min, difficulty, ingredients, description, steps, tip, storage
const R=(name,orig,meals,cuisine,yld,prep,cook,level,ing,desc,steps,tip,store,baked)=>BOOK.push({name,orig,meals:meals.split(","),cuisine,yld,prep,cook,min:prep+cook,level,
 qty:Object.fromEntries(ing.split(",").map(p=>{const[k,v]=p.split(":");return[k,+v]})),desc,steps:steps.split("|"),tip,store,baked:!!baked});
const RICE="Serve with freshly cooked or fried rice.";
const COLD="Cool, cover and refrigerate within 2 hours. Eat within 3 days and reheat until steaming hot.";
const BREAD="Keep in an airtight container at room temperature for up to 2 days, or freeze for up to 1 month.";

R("Filipino Garlic Fried Rice","Sinangag","b","Filipino",4,10,10,"Easy","rice:.4,garlic:.04,oil:.045,salt:.006",
"Day-old rice tossed with crisp golden garlic, the base of the Filipino silog breakfast.",
"Cook the rice a day ahead and chill it. Before frying, break up all clumps with wet fingers or a fork.|Peel and finely mince the garlic.|Put the oil and garlic in a cold wok, then turn the heat to medium-low. Stir for 3 to 4 minutes until light golden. Remove half the garlic for topping.|Raise the heat to medium-high and add the rice. Press it against the pan and toss to coat every grain.|Sprinkle in the salt and keep tossing for 5 to 7 minutes until hot and slightly toasted.|Taste, adjust the salt and top with the reserved garlic.",
"Starting the garlic in cold oil helps it brown evenly without turning bitter.",COLD);
R("Longganisa with Garlic Rice and Egg","Longsilog","b","Ilocano",2,10,20,"Easy","longganisa:6,rice:.25,garlic:.02,egg:2,oil:.03,vinegar:.03,salt:.003",
"Garlicky Vigan sausage with fried rice and egg.",
"Place the longganisa in a pan with 1/2 cup water over medium heat.|Cover and simmer for 8 minutes, turning once.|Uncover and let the water evaporate. Fry in the rendered fat over medium-low for 6 to 8 minutes until browned and cooked through. Remove.|In a clean pan, brown the garlic in half the oil, add day-old rice and salt and toss until hot.|Fry the eggs in the remaining oil for about 3 minutes.|Serve together with vinegar for dipping.",
"Keep the heat moderate after the water dries so the sugar in the sausage does not burn.",COLD);
R("Beef Tapa with Garlic Rice and Egg","Tapsilog","b","Filipino",4,20,20,"Easy","tapa:.5,soy:.06,vinegar:.03,sugar:.03,garlic:.06,pepper:.002,oil:.07,rice:.5,egg:4,salt:.006",
"Sweet-salty cured beef strips served with garlic rice and a fried egg.",
"Slice the beef against the grain into thin strips about 3 mm thick. Partly freezing it makes slicing easier.|Mix soy sauce, vinegar, sugar, half the garlic and the pepper.|Massage the beef with the marinade. Cover and refrigerate for at least 4 hours, best overnight. Marinating time is not counted above.|Heat a little oil in a wide pan over medium-high heat. Lay in the beef in one layer, working in batches.|Cook 2 to 3 minutes per side until the liquid reduces and the edges caramelize.|Make garlic rice with the remaining garlic, rice and salt.|Fry the eggs and serve with sliced tomatoes or vinegar.",
"Do not crowd the pan or the beef will steam instead of sear.","Marinated raw beef keeps 2 days chilled or 1 month frozen. "+COLD);
R("Tocino with Garlic Rice and Egg","Tosilog","b","Filipino",2,10,25,"Easy","tocino:.25,rice:.25,garlic:.02,egg:2,oil:.03,salt:.003",
"Sweet cured pork, caramelized until sticky.",
"Separate the tocino slices and put them in a pan with 1/2 cup water.|Cover and simmer over medium heat for 10 minutes until the pork is cooked through.|Uncover and let the water evaporate.|Add a little oil, lower the heat and fry, turning often, for 5 to 7 minutes until glazed with slightly charred edges.|Make garlic rice and fry the eggs.|Serve with cucumber or vinegar.",
"Watch closely in the last minutes because the glaze burns quickly.",COLD);
R("Filipino Milkfish Breakfast Meal","Bangsilog","b","Filipino",2,10,20,"Medium","daing:.5,oil:.08,rice:.25,garlic:.02,egg:2,salt:.003,vinegar:.03,tomato:.15",
"Crisp marinated milkfish with garlic rice and egg.",
"Drain the boneless daing na bangus and pat it very dry.|Heat the oil in a pan over medium heat.|Lay the fish skin side up and cover partly to guard against spatter. Fry for 5 to 6 minutes.|Turn once and fry the skin side for 4 to 5 minutes until crisp.|Drain on a rack. Make garlic rice and fry the eggs.|Serve with sliced tomato and vinegar.",
"A dry surface gives crisp skin and less spattering.",COLD);
R("Hotdog with Garlic Rice and Egg","Hotsilog","b","Filipino",2,5,15,"Easy","hotdog:.2,rice:.25,garlic:.02,egg:2,oil:.03,salt:.003",
"A quick silog that children like.",
"Score the hotdogs with shallow diagonal cuts.|Fry over medium heat in a little oil, rolling them often, for 5 minutes until browned and hot through. Remove.|Brown the garlic in the same pan, add rice and salt and toss until hot.|Fry the eggs in a clean, lightly oiled pan.|Serve with banana ketchup or tomato sauce if you like.",
"Scoring keeps the hotdogs from bursting.",COLD);
R("Corned Beef with Garlic Rice and Egg","Cornsilog","b","Filipino",2,10,20,"Easy","cornedbeef:1,potato:.15,onion:.06,garlic:.03,oil:.05,rice:.25,egg:2,salt:.003",
"Sauteed canned corned beef with potato, plus rice and egg.",
"Dice the potato into small cubes and slice the onion. Mince the garlic.|Fry the potato in oil over medium heat for 6 to 8 minutes until golden and tender. Set aside.|Saute half the garlic and the onion until soft.|Add the corned beef, break it up and cook for 5 minutes.|Return the potato and cook 2 more minutes until the edges crisp.|Make garlic rice with the rest of the garlic, fry the eggs and serve.",
"Leave the beef undisturbed for a minute at the end for crisp bits.",COLD);
R("Pork Adobo with Rice","Adobong Baboy","b,l,d","Filipino",4,10,50,"Easy","pork:.6,soy:.08,vinegar:.1,garlic:.05,bayleaf:1,pepper:.003,sugar:.015,oil:.03,rice:.5",
"Pork belly or shoulder braised in vinegar, soy sauce and garlic.",
"Cut the pork into 4 cm cubes.|Combine pork, soy sauce, half the garlic, bay leaves and pepper. Marinate for 30 minutes if you have time.|Put everything in a pot with 1 cup water and bring to a boil.|Add the vinegar and simmer for 2 minutes without stirring.|Cover and simmer on low for 35 to 40 minutes until tender.|Lift out the pork and brown it in oil with the remaining garlic.|Return it to the sauce, add sugar and reduce for 5 minutes until glossy.",
"Adobo tastes better after resting, so it is a good dish to cook ahead.",COLD);
R("Fried Bangus with Rice","Pritong Bangus","b,l,d","Filipino",2,10,15,"Medium","bangus:.5,salt:.006,pepper:.001,oil:.1,rice:.2,tomato:.15",
"Simply salted milkfish fried until golden.",
"Have the milkfish cleaned and sliced or butterflied. Rinse and pat very dry.|Rub with salt and pepper and rest for 10 minutes.|Heat the oil over medium-high until a corner of the fish sizzles.|Fry for 6 minutes without moving it.|Turn carefully and fry 5 to 6 minutes more until the flesh is opaque and flakes.|Drain and serve with rice and tomatoes.",
"Do not move the fish until a crust forms and it releases by itself.",COLD);
R("Fried Daing with Rice","Daing na Bangus","b","Filipino",2,15,12,"Easy","bangus:.5,vinegar:.12,garlic:.04,salt:.008,pepper:.002,oil:.08,rice:.2",
"Butterflied milkfish marinated in garlic vinegar, then fried.",
"Butterfly the milkfish and remove the innards. Rinse well.|Mix vinegar, crushed garlic, salt and pepper.|Lay the fish in the marinade, cover and refrigerate overnight. Marinating time is not counted above.|Drain and pat dry.|Fry in hot oil over medium heat, about 5 minutes per side, until crisp.|Serve with rice and spiced vinegar.",
"Marinate in glass or plastic, not bare aluminum.",COLD);
R("Fried Dried Fish with Rice","Tuyo at Kanin","b","Filipino",2,5,8,"Easy","tuyo:1,oil:.04,rice:.25,tomato:.2,vinegar:.03",
"Crisp salted dried fish with rice and tomatoes.",
"Brush excess salt off the fish. Do not wash it.|Open a window or switch on a fan, as the smell is strong.|Heat the oil over medium-low heat.|Fry the fish about 1 to 2 minutes per side until crisp. It browns fast.|Drain and serve with rice, tomatoes and vinegar.",
"Low heat keeps it from turning bitter.","Best eaten right away. Keep uncooked tuyo sealed and dry, ideally chilled.");
R("Filipino Chicken Adobo","Adobong Manok","b,l,d","Filipino",4,10,45,"Easy","chicken:1,soy:.1,vinegar:.12,garlic:.06,bayleaf:1,pepper:.003,sugar:.015,oil:.04,rice:.6",
"The classic braise of chicken in vinegar, soy sauce and garlic.",
"Cut the chicken into serving pieces.|Marinate with soy sauce, half the garlic, bay leaves and pepper for 30 minutes in the refrigerator.|Put chicken and marinade in a pot with 3/4 cup water and bring to a boil.|Add the vinegar and simmer 2 minutes without stirring.|Cover and simmer on low for 25 to 30 minutes until no pink remains at the bone.|Remove the chicken and brown it in oil with the rest of the garlic.|Reduce the sauce with sugar, return the chicken and coat.|"+RICE,
"Use bone-in pieces for a richer sauce.",COLD);
R("Sardines with Rice","Ginisang Sardinas","b,l,d","Filipino",2,5,10,"Easy","sardines:2,onion:.06,garlic:.02,tomato:.15,oil:.03,rice:.25,pepper:.001",
"Canned sardines sauteed with garlic, onion and tomato.",
"Slice the onion and tomato and mince the garlic.|Saute garlic in oil over medium heat until light golden.|Add onion and cook 1 minute, then tomato and cook 3 minutes until soft.|Add the sardines with their sauce and 1/4 cup water.|Simmer 4 minutes, stirring gently so the fish stays whole.|Season with pepper and serve over rice.",
"A squeeze of calamansi brightens the sauce.",COLD);
R("Fried Egg with Garlic Rice","Sinangag at Itlog","b","Filipino",2,5,12,"Easy","egg:4,rice:.25,garlic:.02,oil:.045,salt:.004",
"The simplest silog.",
"Mince the garlic and break up day-old rice.|Brown the garlic in most of the oil over medium-low heat.|Add rice and salt and toss on medium-high for 5 minutes. Divide between plates.|Heat the remaining oil in the pan.|Crack in the eggs and cook 2 to 3 minutes until the whites are set. Cover briefly for firmer yolks.",
"Cook eggs until the yolks are firm for young children and pregnant family members.",COLD);
R("Scrambled Eggs with Tomatoes and Rice","Itlog na may Kamatis","b","Filipino",2,5,8,"Easy","egg:4,tomato:.2,onion:.05,oil:.03,salt:.003,pepper:.001,rice:.25",
"Soft eggs folded into sauteed tomatoes.",
"Dice the tomatoes and onion.|Beat the eggs with salt and pepper.|Saute the onion in oil until soft, then the tomatoes for 3 minutes until their juice reduces.|Lower the heat and pour in the eggs.|Wait 20 seconds, then fold gently until just set.|Serve at once with rice.",
"Cook off the tomato juice first so the eggs are not watery.",COLD);
R("Filipino Pork Sausage with Rice","Longganisang Skinless","b","Filipino",2,5,15,"Easy","porksausage:6,oil:.03,rice:.25,tomato:.15,vinegar:.03",
"Skinless sweet sausage fried until caramelized.",
"Thaw frozen sausages in the refrigerator.|Heat the oil over medium-low heat.|Add the sausages with space between them.|Fry for 10 to 12 minutes, turning every 2 minutes, until browned and no longer pink inside.|Serve with rice, tomatoes and vinegar.",
"Roll rather than prick them to keep the juices.",COLD);
R("Champorado (Chocolate Rice Porridge)","Champorado at Tuyo","b","Filipino",4,5,35,"Easy","glut:.25,cocoa:1,sugar:.1,milk:.25,salt:.001,tuyo:1,oil:.02",
"Chocolate glutinous rice porridge, paired with salty dried fish.",
"Rinse the glutinous rice once.|Boil 6 cups water in a heavy pot and add the rice.|Lower the heat and simmer for 20 minutes, stirring often so it does not stick.|Dissolve the tablea in a cup of the hot liquid and stir it back in.|Add sugar and salt and cook 8 to 10 minutes until thick and the grains are soft.|Fry the dried fish until crisp.|Ladle the porridge, drizzle with milk and serve the fish on the side.",
"It thickens as it cools, so loosen with hot water.",COLD);
R("Arroz Caldo","Arroz Caldo","b,d","Filipino",4,15,45,"Easy","glut:.15,rice:.1,chicken:.5,ginger:.05,onion:.08,garlic:.04,oil:.03,fishsauce:.03,egg:4,springonion:1,pepper:.002",
"Ginger-rich chicken rice porridge with egg and toasted garlic.",
"Cut the chicken into small serving pieces. Slice the ginger into thin strips.|Fry the garlic in oil until golden and set it aside.|In the same oil saute ginger and onion until fragrant.|Add chicken and fish sauce and cook 5 minutes.|Add both rices and stir for 2 minutes to toast.|Pour in 7 cups water, boil, then simmer on low for 30 minutes, stirring now and then.|Meanwhile hard-boil the eggs for 10 minutes and peel.|Top bowls with egg, toasted garlic, spring onion and pepper.",
"Add hot water if it gets too thick. Serve with calamansi.",COLD);
R("Chicken Lugaw","Lugaw na Manok","b,d","Filipino",4,10,45,"Easy","rice:.2,chicken:.4,ginger:.03,onion:.06,garlic:.02,oil:.02,fishsauce:.03,springonion:1,salt:.003",
"A plain, soothing rice porridge with shredded chicken.",
"Simmer the chicken in 8 cups water with ginger and half the onion for 20 minutes.|Remove the chicken, cool a little and shred. Strain and keep the broth.|Saute garlic and the remaining onion in oil.|Add the rice and stir 1 minute.|Pour in the broth and simmer 25 minutes, stirring often, until the grains break down.|Return the chicken, season with fish sauce and salt and heat through.|Top with spring onion.",
"Stir from the bottom so it does not scorch.",COLD);
R("Goto","Goto (Beef Tripe Porridge)","b,d","Filipino",6,30,150,"Hard","tripe:.5,glut:.3,ginger:.08,onion:.1,garlic:.06,oil:.04,fishsauce:.04,salt:.02,pepper:.003,springonion:1,egg:6",
"Thick glutinous rice porridge with tender beef tripe.",
"Buy cleaned tripe. Rub it with salt, scrape and rinse several times.|Cover with water, boil 10 minutes, then discard the water and rinse.|Cover with fresh water and half the ginger. Simmer 1 1/2 to 2 hours until tender, adding water as needed. A pressure cooker takes about 40 minutes.|Slice the tripe into small strips and keep the broth.|Fry the garlic until golden and set aside. Saute the remaining ginger and the onion.|Add tripe and fish sauce, then the rice, and stir 2 minutes.|Add 10 cups liquid (broth plus water) and simmer 30 minutes, stirring often.|Serve with boiled egg, garlic, spring onion and pepper.",
"Cook the tripe the day before to shorten the morning.",COLD);
R("Plain Lugaw with Boiled Egg","Lugaw at Itlog","b,d","Filipino",4,5,40,"Easy","rice:.2,ginger:.03,salt:.006,egg:4,garlic:.02,oil:.02,springonion:1",
"Budget porridge with ginger and egg.",
"Rinse the rice once.|Boil 8 cups water with sliced ginger.|Add rice, lower the heat and simmer 35 minutes, stirring often.|Boil the eggs for 10 minutes, cool in water and peel.|Fry minced garlic in oil until golden.|Season the porridge and top with egg, garlic and spring onion.",
"Add water for a thinner lugaw.",COLD);
R("Tokwa with Soy-Garlic Sauce and Rice","Pritong Tokwa","b,l,d","Filipino",2,10,15,"Easy","tofu:4,oil:.1,soy:.03,vinegar:.04,garlic:.01,onion:.05,sugar:.005,rice:.25,pepper:.001",
"Golden fried tofu with a sharp dipping sauce.",
"Press the tofu between towels for 10 minutes.|Cut into cubes.|Heat oil over medium-high heat and fry in batches, 3 to 4 minutes per side, until golden. Drain.|Stir soy sauce, vinegar, sugar, pepper, minced garlic and chopped onion.|Pour over just before eating or serve on the side with rice.",
"Sauce added late keeps the tofu crisp.",COLD);
R("Tortang Talong","Tortang Talong","b,l","Filipino",2,15,20,"Easy","eggplant:.3,egg:3,onion:.04,garlic:.01,salt:.004,pepper:.001,oil:.06,rice:.25",
"Charred eggplant flattened and fried in egg.",
"Prick the eggplants and grill over a flame or in a dry pan, turning, for 8 to 10 minutes until soft and charred.|Cool slightly and peel, keeping the stems.|Flatten each gently with a fork.|Beat eggs with salt, pepper, finely chopped onion and garlic.|Dip an eggplant in the egg.|Fry in hot oil over medium heat, spooning extra egg on top, 3 minutes per side until set and golden.|Serve with rice and banana ketchup.",
"Cover the hot eggplants for 5 minutes and the skins slip off easily.",COLD);
R("Filipino Corned Beef Omelette","Tortang Corned Beef","b","Filipino",3,10,20,"Easy","cornedbeef:1,egg:4,potato:.15,onion:.06,garlic:.015,oil:.06,salt:.002,pepper:.001,rice:.35",
"Corned beef and potato bound with egg.",
"Dice the potato finely and fry until tender.|Saute garlic and onion, add corned beef and cook 4 minutes. Cool a little.|Beat the eggs with salt and pepper.|Stir the beef and potato into the eggs.|Spoon patties into an oiled pan over medium-low heat.|Cook 3 minutes per side until the centre is set.|Serve with rice.",
"Small patties are easier to flip than one large omelette.",COLD);
R("Vegetable Omelette with Rice","Tortang Gulay","b","Filipino",3,15,15,"Easy","egg:5,cabbage:.1,carrot:.08,onion:.06,tomato:.1,oil:.05,salt:.004,pepper:.001,rice:.35",
"Eggs packed with finely chopped vegetables.",
"Shred the cabbage, grate the carrot and dice the onion and tomato.|Saute onion, carrot and cabbage for 4 minutes until just tender. Cool slightly.|Beat the eggs with salt and pepper and fold in the vegetables and tomato.|Heat oil in a pan over medium-low heat.|Pour in, cover and cook 4 minutes until the top is nearly set.|Flip in halves and cook 2 minutes more. Serve with rice.",
"Pre-cooking removes water that would make the omelette soggy.",COLD);
R("Pandesal with Butter","Pandesal at Mantikilya","b","Filipino",2,5,5,"Easy","pandesal:6,butter:.04",
"Warm bread rolls with butter.",
"Buy fresh pandesal from a local bakery.|If cold, reheat in a covered dry pan on low for 3 to 4 minutes, turning once.|Split each roll.|Spread with softened butter while warm.|Serve with coffee or hot chocolate.",
"A sprinkle of sugar makes a childhood favorite.",BREAD,1);
R("Pandesal with Cheese","Pandesal at Keso","b","Filipino",2,5,6,"Easy","pandesal:6,cheese:1,butter:.015",
"Pandesal filled with melting cheese.",
"Slice the cheese.|Split the pandesal without cutting all the way through.|Spread a thin layer of butter inside.|Fill with cheese.|Toast in a covered pan on low for 4 to 5 minutes until the cheese softens.",
"Covering the pan softens the cheese before the crust burns.","Eat while warm.",1);
R("Pandesal with Peanut Butter","Pandesal at Peanut Butter","b","Filipino",2,5,0,"Easy","pandesal:6,peanutbutter:.08",
"A filling no-cook breakfast.",
"Warm the pandesal if you like.|Split each roll.|Stir the peanut butter to mix in its oil.|Spread inside each roll.|Serve with milk or sliced banana.",
"Check for nut allergies before serving others.",BREAD,1);
R("Pandesal with Scrambled Egg","Pandesal at Itlog","b","Filipino",2,5,5,"Easy","pandesal:6,egg:3,butter:.02,salt:.002,pepper:.001,milk:.03",
"Soft eggs in warm rolls.",
"Beat eggs with milk, salt and pepper.|Melt the butter in a pan over low heat.|Pour in the eggs.|Push gently with a spatula for 2 to 3 minutes until softly set.|Split the pandesal, fill and serve.",
"Take the pan off the heat slightly early; the eggs keep cooking.",COLD,1);
R("Filipino Cheese Bread","Cheese Bread","b","Filipino",12,30,18,"Medium","flour:.4,sugar:.08,milk:.2,butter:.08,egg:1,yeast:.007,salt:.005,cheese:1,crumbs:.03",
"Soft sweet rolls with cheese inside and a buttery sugar coat. Allow about 2 hours for rising.",
"Warm the milk until just lukewarm. Stir in 1 teaspoon of the sugar and the yeast and leave 5 minutes.|Mix flour, 50 g of the sugar, salt, egg, half the butter and the milk.|Knead 10 minutes until smooth and elastic.|Cover in a greased bowl and let rise 1 hour until doubled.|Divide into 12. Flatten each, wrap a cheese stick inside and seal well.|Roll in breadcrumbs, set on a lined tray and rise 40 minutes.|Bake at 175 C for 15 to 18 minutes until golden.|Brush with the remaining butter and roll in the remaining sugar.",
"Seal the seams tightly so cheese does not leak.",BREAD,1);
R("Spanish Bread","Spanish Bread","b,m","Filipino",12,40,18,"Medium","flour:.4,sugar:.05,milk:.2,butter:.14,egg:1,yeast:.007,salt:.005,brownsugar:.1,crumbs:.08",
"Rolled bread with a sweet butter filling. Allow about 2 hours for rising.",
"Activate the yeast in lukewarm milk with a pinch of sugar for 5 minutes.|Add flour, white sugar, salt, egg and 40 g butter and knead 10 minutes.|Let rise 1 hour until doubled.|For the filling, mix the remaining soft butter, brown sugar and half the breadcrumbs.|Divide the dough into 12 and roll each into a long triangle.|Spread filling on the wide end and roll up to the tip.|Coat in the remaining breadcrumbs and rise 40 minutes.|Bake at 175 C for 15 to 18 minutes.",
"Keep a margin around the filling so it stays inside.",BREAD,1);
R("Ensaymada","Ensaymada","b,m","Filipino",12,45,18,"Hard","flour:.45,sugar:.12,milk:.18,butter:.2,egg:4,yeast:.01,salt:.005,cheese:1",
"Buttery coiled brioche topped with sugar and cheese. Allow about 3 hours for rising.",
"Activate the yeast in lukewarm milk with a teaspoon of sugar.|Separate the eggs and use the yolks. Mix flour, 60 g sugar, salt, yolks and the milk.|Knead in 100 g soft butter a little at a time, 12 to 15 minutes, until silky.|Let rise about 1 1/2 hours until doubled.|Divide into 12. Roll each thin, brush with butter and roll into a rope.|Coil into greased molds and rise 1 hour.|Bake at 170 C for 15 to 18 minutes until lightly golden.|Cool, spread with butter, then top with the remaining sugar and grated cheese.",
"The dough is soft and sticky. Resist adding much more flour. Keep the egg whites for another dish.",BREAD,1);
R("Pan de Coco","Pan de Coco","b,m","Filipino",12,40,20,"Medium","flour:.4,sugar:.06,milk:.2,butter:.05,egg:1,yeast:.007,salt:.005,coconutmeat:.25,brownsugar:.12,crumbs:.03",
"Soft buns filled with sweet coconut. Allow about 2 hours for rising.",
"Cook coconut and brown sugar with 1/4 cup water over medium-low heat, stirring, until thick and nearly dry, about 12 minutes. Cool fully.|Activate the yeast in lukewarm milk.|Add flour, white sugar, salt, egg and butter. Knead 10 minutes.|Let rise 1 hour.|Divide into 12, fill each with coconut and seal.|Place seam down, sprinkle with breadcrumbs and rise 40 minutes.|Prick a small hole in each top.|Bake at 175 C for 18 to 20 minutes.",
"Warm filling weakens the dough, so chill it first.",BREAD,1);
R("Monay","Monay (Pan de Monja)","b,m","Filipino",10,30,20,"Medium","flour:.45,sugar:.06,milk:.26,butter:.04,yeast:.007,salt:.007",
"A dense, plain bakery roll with a split centre. Allow about 2 hours for rising.",
"Activate the yeast in lukewarm milk with a little sugar.|Add flour, remaining sugar, salt and soft butter.|Knead 10 to 12 minutes into a firm, smooth dough.|Let rise 1 hour.|Divide into 10 and shape tight balls.|Press a deep line across each with a floured thin stick or the back of a knife.|Rise 40 minutes.|Bake at 180 C for 18 to 20 minutes until browned.",
"A firm dough gives monay its close crumb.",BREAD,1);
R("Puto","Putong Puti","b,m","Filipino",24,15,20,"Easy","riceflour:.4,sugar:.15,coconut:2,bakingpowder:.015,salt:.003",
"Steamed rice cakes made with rice flour. Use regular rice flour, not glutinous.",
"Whisk rice flour, sugar, baking powder and salt.|Add coconut milk and 1 cup water and whisk until smooth.|Rest the batter 30 minutes.|Boil water in a steamer and wrap the lid in cloth to catch drips.|Grease small molds and fill three-quarters full.|Steam over steady medium-high heat for 15 to 20 minutes without lifting the lid early.|Cool 5 minutes and unmold.",
"Work in batches and do not let the steamer run dry.","Cover and refrigerate up to 2 days. Steam again to soften.",1);
R("Bibingka","Bibingka","b,m","Filipino",8,15,35,"Medium","riceflour:.25,sugar:.12,coconut:2,egg:3,bakingpowder:.012,salt:.002,butter:.06,cheese:1,coconutmeat:.1,bananaleaf:1",
"Oven-baked rice cake on banana leaf with cheese and coconut.",
"Pass banana leaves over a low flame until glossy and pliable, then line two round pans.|Heat the oven to 190 C.|Whisk rice flour, baking powder and salt.|Beat eggs with sugar, add coconut milk and half the melted butter.|Stir in the dry mix until smooth.|Pour into the pans and bake 15 minutes until the top begins to set.|Add cheese slices and bake 15 to 20 minutes more until browned and a skewer comes out clean.|Brush with butter and serve with grated coconut.",
"This oven version does not need a clay pot.","Refrigerate up to 2 days and reheat covered.",1);
R("Suman with Hot Chocolate","Suman at Tsokolate","b,m","Filipino",8,40,60,"Medium","glut:.4,coconut:3,salt:.008,sugar:.08,bananaleaf:1,cocoa:1,milk:.5",
"Sticky rice logs in banana leaf, dipped in sugar and served with thick chocolate.",
"Soak the glutinous rice for 1 hour and drain.|Simmer coconut milk and salt, add the rice and stir over medium-low for 10 to 12 minutes until the liquid is absorbed. Cool.|Wilt the banana leaves over a flame and cut into rectangles.|Spoon rice along each leaf, roll tightly, fold the ends and tie in pairs.|Steam for 40 to 45 minutes until the rice is fully soft.|Dissolve the tablea in the milk with half the sugar over low heat, whisking until thick.|Serve the suman with the rest of the sugar and the hot chocolate.",
"Do not wrap too tightly; the rice still swells.","Refrigerate wrapped up to 3 days. Re-steam before eating.",1);
R("Banana Pancakes","Banana Pancakes","b","Western",4,10,20,"Easy","flour:.2,sugar:.03,bakingpowder:.008,salt:.002,egg:1,milk:.25,butter:.03,banana:.25",
"Fluffy pancakes with ripe banana.",
"Whisk flour, sugar, baking powder and salt.|Mash half the banana and whisk with egg, milk and melted butter.|Combine wet and dry just until no dry flour remains. Small lumps are fine.|Rest 5 minutes.|Heat a lightly greased pan on medium-low.|Pour 1/4 cup batter and cook until bubbles break, about 2 minutes, then flip for 1 minute.|Serve topped with the remaining sliced banana.",
"Overmixing makes pancakes tough.",COLD);
R("Filipino Hot Chocolate","Tsokolate","b,m","Filipino",4,5,15,"Easy","cocoa:1,milk:.5,sugar:.05",
"Thick chocolate drink made from tablea.",
"Bring 2 cups water to a gentle boil.|Add the tablea and stir until dissolved.|Lower the heat and pour in the milk.|Whisk with a wire whisk or batidor until frothy.|Add sugar to taste.|Simmer 3 to 5 minutes until it coats a spoon and serve hot.",
"Do not boil hard after adding milk.","Refrigerate up to 2 days and reheat gently.");
R("Banana Oatmeal","Oatmeal na may Saging","b","Western",2,5,8,"Easy","oats:.25,milk:.25,banana:.25,sugar:.02,salt:.001",
"Creamy oats topped with banana.",
"Bring the milk and 1 cup water to a gentle simmer with the salt.|Stir in about 100 g oats.|Cook on low, stirring, for 4 to 5 minutes until thick.|Slice the banana.|Stir half into the oats and put the rest on top.|Sweeten to taste.",
"Ripe banana lets you use less sugar.",COLD);

// Merge into the planner: replace quick recipes with the same name, add the rest.
BOOK.forEach(b=>{b.ing=Object.fromEntries(Object.entries(b.qty).map(([i,q])=>[i,q*2/b.yld]));
 const at=RECIPES.findIndex(r=>r.name===b.name); at<0?RECIPES.push(b):RECIPES[at]=b;});
