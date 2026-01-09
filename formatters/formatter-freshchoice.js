const rawList = `
 COCA-COLA 2.25L	https://gleneden.store.freshchoice.co.nz/lines/coca-cola-2-25l
 COKE ZERO SUGAR 2.25L	https://gleneden.store.freshchoice.co.nz/lines/coca-cola-no-sugar-drink-2-25l
 V BLUE 500ML CAN	https://gleneden.store.freshchoice.co.nz/lines/v-blue-energy-drink-blue-guarana-can-500ml
 UFC REFRESH NATURAL COCONUT WATER 1L	https://gleneden.store.freshchoice.co.nz/lines/ufc-coconut-water-100-natural-1l
 WHITTAKERS BLOCK CREAMY MILK 250G	https://gleneden.store.freshchoice.co.nz/lines/whittakers-chocolate-block-creamy-milk-250g
 COCA-COLA 1.5L	https://gleneden.store.freshchoice.co.nz/lines/coca-cola-1-5l
 SNICKERS BAR 44G	https://gleneden.store.freshchoice.co.nz/lines/snickers-chocolate-bar-44g-44g
 SPRITE LEMONADE 2.25L	https://gleneden.store.freshchoice.co.nz/lines/sprite-lemonade-2-25l
 COKE ZERO SUGAR SOFT DRINK 1.5L	https://gleneden.store.freshchoice.co.nz/lines/coke-zero-sugar-soft-drink-1-5l
 PASEO T/T 3 PLY WHITE LONG 8S	https://gleneden.store.freshchoice.co.nz/lines/paseo-toilet-paper-3-ply-long-roll-white-8-pack
 SURF LAUNDRY POWDER TROPICAL 1KG	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-powder-tropical-lily-1kg
 SPRITE ZERO LEMONADE 2.25L	https://gleneden.store.freshchoice.co.nz/lines/sprite-lemonade-zero-2-25l
 RED BULL ENERGY DRINK 473ML CAN	https://gleneden.store.freshchoice.co.nz/lines/red-bull-energy-drink-473ml
 CADBURY MILK 180G	https://gleneden.store.freshchoice.co.nz/lines/cadbury-chocolate-block-dairy-milk-chocolate-180g
 KIWI BLUE STILL WATER 1.5L	https://gleneden.store.freshchoice.co.nz/lines/kiwi-blue-still-water-1-5l
 V GREEN 500ML CAN	https://gleneden.store.freshchoice.co.nz/lines/v-energy-drink-guarana-can-500ml
 SCHWEPPES SPARKLING DUET 1.5L	https://gleneden.store.freshchoice.co.nz/lines/schweppes-sparkling-lemonade-1-5l
 MONSTER ENERGY DRINK GREEN 553ML	https://gleneden.store.freshchoice.co.nz/lines/monster-energy-green-500ml
 KIWISOFTS T/T 2PLY WHITE 18S	https://gleneden.store.freshchoice.co.nz/lines/kiwisoft-toilet-paper-18-pack
 SCHWEPPES SPARKLING RASPBERRY 1.5L	https://gleneden.store.freshchoice.co.nz/lines/schweppes-sparkling-raspberry-1-5l
 MONSTER ENERGY ULTRA ZERO 500ML CAN	https://gleneden.store.freshchoice.co.nz/lines/monster-energy-ultra-zero-500ml
 MONSTER ENERGY MANGO LOCO 500ML	https://gleneden.store.freshchoice.co.nz/lines/monster-energy-juice-mango-loco-500ml-can
 LEMON AND PAEROA 2.25L	https://gleneden.store.freshchoice.co.nz/lines/lemon-paeroa-2-25l
 SPECIAL BLEND GRANULES REFILL 90G	https://gleneden.store.freshchoice.co.nz/lines/special-blend-coffee-granulated-90g
 CADBURY BAR CRUNCHIE 50G	https://gleneden.store.freshchoice.co.nz/lines/cadbury-bar-crunchie-50g
 MUSASHI ENERGY DRINK WATERMELON 500ML	https://gleneden.store.freshchoice.co.nz/lines/musashi-energy-drink-watermelon-flavour-500mlv
 INDOMIE NDLS MI/G BBQ CHK 10S	https://gleneden.store.freshchoice.co.nz/lines/indomie-instant-noodles-bbq-chicken-10-pack
 PUMP STILL WATER 750ML	https://gleneden.store.freshchoice.co.nz/lines/pump-spring-water-750ml
 PEPSI MAX 1.5L	https://gleneden.store.freshchoice.co.nz/lines/pepsi-max-1-5l
 INDOMIE MI GORENG BBQ CHICKEN 80G 5S	https://gleneden.store.freshchoice.co.nz/lines/indomie-noodles-bbq-chicken-5-pack
 MUSASHI ENERGY DRINK MANGO 500ML	https://gleneden.store.freshchoice.co.nz/lines/musashi-energy-drink-mango-500ml
 LIFT LEMON 2.25L	https://gleneden.store.freshchoice.co.nz/lines/lift-lemon-2-25l
 MUSASHI ENERGY DRINK GREEN APPLE 500ML	https://gleneden.store.freshchoice.co.nz/lines/musashi-ed-green-apple-500ml
 NESTLE KIT KAT MILK CHOC BLOCK 160G	https://gleneden.store.freshchoice.co.nz/lines/nestle-kitkat-milk-chocolate-block-160g
 PEDIGREE VITAL ADULT CHICKEN 3KG	https://gleneden.store.freshchoice.co.nz/lines/pedigree-dog-food-dry-adult-complete-nutrition-with-real-chicken-3kg
 SURF LAUNDRY LIQUID TROPICAL 1L	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-liquid-2-in-1-front-top-loader-tropical-1l
 FANTA ORANGE 2.25L	https://gleneden.store.freshchoice.co.nz/lines/fanta-orange-2-25l
 COKE ZERO SUGAR 440ML	https://gleneden.store.freshchoice.co.nz/lines/coca-cola-zero-sugar-soft-drink-440ml
 PALM BEEF CORNED 326G	https://gleneden.store.freshchoice.co.nz/lines/palm-corned-beef-with-juices-326g
 SPRITE 1.5L	https://gleneden.store.freshchoice.co.nz/lines/sprite-lemonade-1-5l
 MOUNTAIN DEW 1.5L BTL	https://gleneden.store.freshchoice.co.nz/lines/mountain-dew-1-5l
 POWERADE MOUNTAIN BLAST 750ML	https://gleneden.store.freshchoice.co.nz/lines/powerade-ion4-mountain-blast-750ml
 SNICKERS FUNSIZE 180G	https://gleneden.store.freshchoice.co.nz/lines/snickers-fun-size-180g-bag
 CUDDLY LAUNDRY SOFTEN SUNSHINE FRESH 1L	https://gleneden.store.freshchoice.co.nz/lines/cuddly-fabric-softener-ultra-sunshine-fresh-1l
 CADBURY CARAMELLO 180G	https://gleneden.store.freshchoice.co.nz/lines/cadbury-chocolate-block-caramello-180g
 COCA COLA 600ML BTL	https://gleneden.store.freshchoice.co.nz/lines/coca-cola-bottle-600ml
 JACK LINKS BEEF STICKS ORIGINAL 12G	https://gleneden.store.freshchoice.co.nz/lines/jack-links-beef-sticks-original-12g
 SURF TROPICAL 2L	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-liquid-2-in-1-front-top-loader-tropical-2l
 V BLUE 250ML CAN	https://gleneden.store.freshchoice.co.nz/lines/v-blue-energy-drink-blue-guarana-can-250ml
 MUSASHI ENERGY DRINK BLUE RASPBRY 500ML	https://gleneden.store.freshchoice.co.nz/lines/musashi-energy-drink-blue-raspberry-500ml
 MUSASHI P HIGH PROTEIN CHOC 900G	https://gleneden.store.freshchoice.co.nz/lines/musashi-high-protein-powder-chocolate-900g
 CHELSEA SUGAR WHITE 1.5KG	https://gleneden.store.freshchoice.co.nz/lines/chelsea-sugar-white-1-5kg
 SURF LAUNDRY LIQUID HERBALS 1L	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-liquid-2-in-1-front-top-loader-herbals-1l
 SURF LAUNDRY POWDER SUNSHINE 1KG	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-powder-sunshine-citrus-1kg
 MOUNTAIN DEW PASSIONFRUIT FRENZY 1.5L	https://gleneden.store.freshchoice.co.nz/lines/mountain-dew-passionfruit-frenzy-1-5l
 FRISKIES SURFIN TURFIN FAVS 1.4KG	https://gleneden.store.freshchoice.co.nz/lines/friskies-cat-food-adult-petcare-surfin-turfin-favourites-1-4kg
 BLUEBIRD CHIPS ORIGINAL CUT RDY SALT150G	https://gleneden.store.freshchoice.co.nz/lines/bluebird-original-potato-chips-ready-salted-150g
 V GREEN 250ML CAN	https://gleneden.store.freshchoice.co.nz/lines/v-energy-drink-guarana-can-250ml
 TNCC PARTY MIX 220G	https://gleneden.store.freshchoice.co.nz/lines/the-natural-confectionary-company-party-mix-220g
 CADBURY PICNIC BAR 46G	https://gleneden.store.freshchoice.co.nz/lines/cadbury-bar-picnic-46g
 COKE ZERO SUGAR CANS 18X330ML	https://gleneden.store.freshchoice.co.nz/lines/coke-zero-sugar-soft-drink-zero-sugar-cans-18-0x330ml
 CAMPBELLS CONDENSED CREAM OF MSHRM 420G	https://gleneden.store.freshchoice.co.nz/lines/campbells-soup-condensed-creamy-mushroom-420g
 NESTLE MILO SOFT PACK 310G	https://gleneden.store.freshchoice.co.nz/lines/nestle-milo-beverage-310g
 SCHWEPPES SPARKLING LIME 1.5L	https://gleneden.store.freshchoice.co.nz/lines/schweppes-sparkling-lime-1-5l
 PACIFIC CORNED BEEF EXPORT 340G	https://gleneden.store.freshchoice.co.nz/lines/pacific-canned-meat-corned-beef-export-340g
 MONSTER ENERGY DRINK 500ML	https://gleneden.store.freshchoice.co.nz/lines/monster-energy-green-500ml
 V SUGARFREE 500ML CAN	https://gleneden.store.freshchoice.co.nz/lines/v-energy-drink-sugar-free-guarana-500ml
 MUSASHI ENERGY DRINK PURPLE GRAPE 500ML	https://gleneden.store.freshchoice.co.nz/lines/musashi-energy-drink-purple-grape-500ml
 NESCAFE ORIGINAL COFFEE 180G	https://gleneden.store.freshchoice.co.nz/lines/nescafe-coffee-original-coffee-180g
 M/MS MINI TUBES 35G	https://gleneden.store.freshchoice.co.nz/lines/m-ms-minis-tube-35g
 M/MS BAG MILK CHOCOLATE 180G	https://gleneden.store.freshchoice.co.nz/lines/m-ms-pouch-milk-chocolate-180g
 SURF SENSITIVE 1KG	https://gleneden.store.freshchoice.co.nz/lines/surf-laundry-powder-sensitive-1kg

`;

const products = rawList
  .trim()
  .split("\n")
  .map(line => {
    // split on tabs or multiple spaces
    const [name, url] = line.split(/\s{2,}|\t/);

    return {
      name: name.trim(),
      url: url.trim(),
    };
  })

export default products;