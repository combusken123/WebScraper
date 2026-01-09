const rawList = `
 COCA-COLA 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=179075
 COKE ZERO SUGAR 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=229608
 V BLUE 500ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=705699
 UFC REFRESH NATURAL COCONUT WATER 1L	https://www.woolworths.co.nz/shop/productdetails?stockcode=798270
 WHITTAKERS BLOCK CREAMY MILK 250G	https://www.woolworths.co.nz/shop/productdetails?stockcode=266869
 COCA-COLA 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=77949
 SNICKERS BAR 44G	https://www.woolworths.co.nz/shop/productdetails?stockcode=206890
 SPRITE LEMONADE 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=179077
 COKE ZERO SUGAR SOFT DRINK 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=227760
 PASEO T/T 3 PLY WHITE LONG 8S	https://www.woolworths.co.nz/shop/productdetails?stockcode=755527
 SURF LAUNDRY POWDER TROPICAL 1KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=840479
 SPRITE ZERO LEMONADE 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271636
 RED BULL ENERGY DRINK 473ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=327603
 CADBURY MILK 180G	https://www.woolworths.co.nz/shop/productdetails?stockcode=814479
 KIWI BLUE STILL WATER 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=263880
 V GREEN 500ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=139864
 SCHWEPPES SPARKLING DUET 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271896
 MONSTER ENERGY DRINK GREEN 553ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=329812
 KIWISOFTS T/T 2PLY WHITE 18S	https://www.woolworths.co.nz/shop/productdetails?stockcode=785052
 SCHWEPPES SPARKLING RASPBERRY 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271773
 BESTFOODS MAYONNAISE REAL 405G	https://www.woolworths.co.nz/shop/productdetails?stockcode=304977
 MONSTER ENERGY ULTRA ZERO 500ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=489787
 MONSTER ENERGY MANGO LOCO 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=698612
 LEMON AND PAEROA 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271683
 SPECIAL BLEND GRANULES REFILL 90G	https://www.woolworths.co.nz/shop/productdetails?stockcode=266800
 CADBURY BAR CRUNCHIE 50G	https://www.woolworths.co.nz/shop/productdetails?stockcode=98368
 MUSASHI ENERGY DRINK WATERMELON 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=554399
 INDOMIE NDLS MI/G BBQ CHK 10S	https://www.woolworths.co.nz/shop/productdetails?stockcode=705082
 PUMP STILL WATER 750ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=153622
 PEPSI MAX 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271600
 INDOMIE MI GORENG BBQ CHICKEN 80G 5S	https://www.woolworths.co.nz/shop/productdetails?stockcode=269953
 MUSASHI ENERGY DRINK MANGO 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=6015082
 LIFT LEMON 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=179083
 MUSASHI ENERGY DRINK GREEN APPLE 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=239289
 NESTLE KIT KAT MILK CHOC BLOCK 160G	https://www.woolworths.co.nz/shop/productdetails?stockcode=360740
 PEDIGREE VITAL ADULT CHICKEN 3KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=317096
 SURF LAUNDRY LIQUID TROPICAL 1L	https://www.woolworths.co.nz/shop/productdetails?stockcode=841315
 FANTA ORANGE 2.25L	https://www.woolworths.co.nz/shop/productdetails?stockcode=179078
 COKE ZERO SUGAR 440ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=228166
 PALM BEEF CORNED 326G	https://www.woolworths.co.nz/shop/productdetails?stockcode=266002
 SPRITE 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271671
 MOUNTAIN DEW 1.5L BTL	https://www.woolworths.co.nz/shop/productdetails?stockcode=271605
 POWERADE MOUNTAIN BLAST 750ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=264513
 SNICKERS FUNSIZE 180G	https://www.woolworths.co.nz/shop/productdetails?stockcode=206889
 CUDDLY LAUNDRY SOFTEN SUNSHINE FRESH 1L	https://www.woolworths.co.nz/shop/productdetails?stockcode=103438
 CADBURY CARAMELLO 180G	https://www.woolworths.co.nz/shop/productdetails?stockcode=814622
 COCA COLA 600ML BTL	https://www.woolworths.co.nz/shop/productdetails?stockcode=93167
 SURF TROPICAL 2L	https://www.woolworths.co.nz/shop/productdetails?stockcode=841319
 V BLUE 250ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=711024
 MUSASHI ENERGY DRINK BLUE RASPBRY 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=178085
 MUSASHI P HIGH PROTEIN CHOC 900G	https://www.woolworths.co.nz/shop/productdetails?stockcode=262252
 CHELSEA SUGAR WHITE 1.5KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=266528
 SURF LAUNDRY LIQUID HERBALS 1L	https://www.woolworths.co.nz/shop/productdetails?stockcode=841320
 SURF LAUNDRY POWDER SUNSHINE 1KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=617558
 MOUNTAIN DEW PASSIONFRUIT FRENZY 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=740703
 FRISKIES SURFIN TURFIN FAVS 1.4KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=6027821
 BLUEBIRD CHIPS ORIGINAL CUT RDY SALT150G	https://www.woolworths.co.nz/shop/productdetails?stockcode=297515
 V GREEN 250ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=139864
 TNCC PARTY MIX 220G	https://www.woolworths.co.nz/shop/productdetails?stockcode=211982
 CADBURY PICNIC BAR 46G	https://www.woolworths.co.nz/shop/productdetails?stockcode=320106
 COKE ZERO SUGAR CANS 18X330ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=229585
 CAMPBELLS CONDENSED CREAM OF MSHRM 420G	https://www.woolworths.co.nz/shop/productdetails?stockcode=34282
 NESTLE MILO SOFT PACK 310G	https://www.woolworths.co.nz/shop/productdetails?stockcode=312463
 SCHWEPPES SPARKLING LIME 1.5L	https://www.woolworths.co.nz/shop/productdetails?stockcode=271776
 PACIFIC CORNED BEEF EXPORT 340G	https://www.woolworths.co.nz/shop/productdetails?stockcode=266006
 MONSTER ENERGY DRINK 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=329812
 V SUGARFREE 500ML CAN	https://www.woolworths.co.nz/shop/productdetails?stockcode=323863
 MUSASHI ENERGY DRINK PURPLE GRAPE 500ML	https://www.woolworths.co.nz/shop/productdetails?stockcode=178289
 NESCAFE ORIGINAL COFFEE 180G	https://www.woolworths.co.nz/shop/productdetails?stockcode=539948
 M/MS MINI TUBES 35G	https://www.woolworths.co.nz/shop/productdetails?stockcode=579
 M/MS BAG MILK CHOCOLATE 180G	https://www.woolworths.co.nz/shop/productdetails?stockcode=460247
 SURF SENSITIVE 1KG	https://www.woolworths.co.nz/shop/productdetails?stockcode=840474
`;

const products = rawList
  .trim()
  .split("\n")
  .map(line => {
    // split on tabs or multiple spaces
    const [name, url] = line.split(/\s{2,}|\t/);

    const stockcode = new URL(url).searchParams.get("stockcode");

    return {
      name: name.trim(),
      stockcode
    };
  })
  .filter(p => p.stockcode);

export default products;