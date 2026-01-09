const rawList = `
 PAMS BURGER BUNS KING SIZE 8PK	https://www.paknsave.co.nz/shop/product/5323568_ea_000pns
 COCA-COLA 2.25L	https://www.paknsave.co.nz/shop/product/5001903_ea_000pns
 COKE ZERO SUGAR 2.25L	https://www.paknsave.co.nz/shop/product/5306378_ea_000pns
 V BLUE 500ML CAN	https://www.paknsave.co.nz/shop/product/5007494_ea_000pns
 UFC REFRESH NATURAL COCONUT WATER 1L	https://www.paknsave.co.nz/shop/product/5008967_ea_000pns
 WHITTAKERS BLOCK CREAMY MILK 250G	https://www.paknsave.co.nz/shop/product/5009651_ea_000pns
 COCA-COLA 1.5L	https://www.paknsave.co.nz/shop/product/5001548_ea_000pns
 SNICKERS BAR 44G	https://www.paknsave.co.nz/shop/product/5307299_ea_000pns
 SPRITE LEMONADE 2.25L	https://www.paknsave.co.nz/shop/product/5001900_ea_000pns
 NONGSHIM RAMYUN BOWL HOT AND SPICY 86G	https://www.paknsave.co.nz/shop/product/5339298_ea_000pns
 COKE ZERO SUGAR SOFT DRINK 1.5L	https://www.paknsave.co.nz/shop/product/5306535_ea_000pns
 PASEO T/T 3 PLY WHITE LONG 8S	https://www.paknsave.co.nz/shop/product/5022379_ea_000pns
 SURF LAUNDRY POWDER TROPICAL 1KG	https://www.paknsave.co.nz/shop/product/5210255_ea_000pns
 PAMS VALUE TOILET TISSUE WHITE 2PLY 40PK	https://www.paknsave.co.nz/shop/product/5288781_ea_000pns
 PAMS VALUE TOILET TISSUE WHITE 2PLY 12PK	https://www.paknsave.co.nz/shop/product/5288784_ea_000pns
 SPRITE ZERO LEMONADE 2.25L	https://www.paknsave.co.nz/shop/product/5007316_ea_000pns
 RED BULL ENERGY DRINK 473ML CAN	https://www.paknsave.co.nz/shop/product/5005255_ea_000pns
 CADBURY MILK 180G	https://www.paknsave.co.nz/shop/product/5249650_ea_000pns
 KIWI BLUE STILL WATER 1.5L	https://www.paknsave.co.nz/shop/product/5005354_ea_000pns
 YUM YUM NOODLES CHICKEN 5PK	https://www.paknsave.co.nz/shop/product/5206566_ea_000pns
 V GREEN 500ML CAN	https://www.paknsave.co.nz/shop/product/5004703_ea_000pns
 SCHWEPPES SPARKLING DUET 1.5L	https://www.paknsave.co.nz/shop/product/5007574_ea_000pns
 MONSTER ENERGY DRINK GREEN 553ML	https://www.paknsave.co.nz/shop/product/5007647_ea_000pns
 KIWISOFTS T/T 2PLY WHITE 18S	https://www.paknsave.co.nz/shop/product/5013532_ea_000pns
 PAMS T/TISSUE LONG ROLL WHT 3 PLY 4PK	https://www.paknsave.co.nz/shop/product/5326346_ea_000pns
 SCHWEPPES SPARKLING RASPBERRY 1.5L	https://www.paknsave.co.nz/shop/product/5002412_ea_000pns
 BESTFOODS MAYONNAISE REAL 405G	https://www.paknsave.co.nz/shop/product/5004590_ea_000pns
 MONSTER ENERGY ULTRA ZERO 500ML CAN	https://www.paknsave.co.nz/shop/product/5090618_ea_000pns
 MONSTER ENERGY MANGO LOCO 500ML	https://www.paknsave.co.nz/shop/product/5242374_ea_000pns
 PAMS T/TISSUE L/R WHITE 3PLY 8PCE	https://www.paknsave.co.nz/shop/product/5211107_ea_000pns
 LEMON AND PAEROA 2.25L	https://www.paknsave.co.nz/shop/product/5001901_ea_000pns
 KARA COCONUT CREAM 400ML	https://www.paknsave.co.nz/shop/product/5013434_ea_000pns
 SPECIAL BLEND GRANULES REFILL 90G	https://www.paknsave.co.nz/shop/product/5012874_ea_000pns
 CADBURY BAR CRUNCHIE 50G	https://www.paknsave.co.nz/shop/product/5005217_ea_000pns
 MUSASHI ENERGY DRINK WATERMELON 500ML	https://www.paknsave.co.nz/shop/product/5325391_ea_000pns
 INDOMIE NDLS MI/G BBQ CHK 10S	https://www.paknsave.co.nz/shop/product/5026740_ea_000pns
 PUMP STILL WATER 750ML	https://www.paknsave.co.nz/shop/product/5002685_ea_000pns
 PEPSI MAX 1.5L	https://www.paknsave.co.nz/shop/product/5007555_ea_000pns
 INDOMIE MI GORENG BBQ CHICKEN 80G 5S	https://www.paknsave.co.nz/shop/product/5029917_ea_000pns
 MUSASHI ENERGY DRINK MANGO 500ML	https://www.paknsave.co.nz/shop/product/5335353_ea_000pns
 LIFT LEMON 2.25L	https://www.paknsave.co.nz/shop/product/5002898_ea_000pns
 MUSASHI ENERGY DRINK GREEN APPLE 500ML	https://www.paknsave.co.nz/shop/product/5309140_ea_000pns
 NESTLE KIT KAT MILK CHOC BLOCK 160G	https://www.paknsave.co.nz/shop/product/5010522_ea_000pns
 PEDIGREE VITAL ADULT CHICKEN 3KG	https://www.paknsave.co.nz/shop/product/5014451_ea_000pns
 SURF LAUNDRY LIQUID TROPICAL 1L	https://www.paknsave.co.nz/shop/product/5033825_ea_000pns?name=surf-tropical-laundry-liquid
 FANTA ORANGE 2.25L	https://www.paknsave.co.nz/shop/product/5001902_ea_000pns
 PALM BEEF CORNED 326G	https://www.paknsave.co.nz/shop/product/5009865_ea_000pns
 SPRITE 1.5L	https://www.paknsave.co.nz/shop/product/5001553_ea_000pns
 MOUNTAIN DEW 1.5L BTL	https://www.paknsave.co.nz/shop/product/5009494_ea_000pns
 POWERADE MOUNTAIN BLAST 750ML	https://www.paknsave.co.nz/shop/product/5010699_ea_000pns
 PAMS DOG DRY KIBBLE MEATY BEEF 8KG	https://www.paknsave.co.nz/shop/product/5230965_ea_000pns
 SNICKERS FUNSIZE 180G	https://www.paknsave.co.nz/shop/product/5307298_ea_000pns
 CUDDLY LAUNDRY SOFTEN SUNSHINE FRESH 1L	https://www.paknsave.co.nz/shop/product/5009640_ea_000pns
 CADBURY CARAMELLO 180G	https://www.paknsave.co.nz/shop/product/5249645_ea_000pns
 COCA COLA 600ML BTL	https://www.paknsave.co.nz/shop/product/5001559_ea_000pns
 JACK LINKS BEEF STICKS ORIGINAL 12G	https://www.paknsave.co.nz/shop/product/5010969_ea_000pns
 SURF TROPICAL 2L	https://www.paknsave.co.nz/shop/product/5033827_ea_000pns
 V BLUE 250ML CAN	https://www.paknsave.co.nz/shop/product/5007495_ea_000pns
 MUSASHI ENERGY DRINK BLUE RASPBRY 500ML	https://www.paknsave.co.nz/shop/product/5292920_ea_000pns
 PAMS PARACETAMOL EASY SWALLOW 20S	https://www.paknsave.co.nz/shop/product/5005738_ea_000pns
 CHELSEA SUGAR WHITE 1.5KG	https://www.paknsave.co.nz/shop/product/5002760_ea_000pns
 SURF LAUNDRY LIQUID HERBALS 1L	https://www.paknsave.co.nz/shop/product/5033826_ea_000pns
 PAMS CAT FOOD CHKN/MINCE GRAVY 700G	https://www.paknsave.co.nz/shop/product/5289584_ea_000pns
 SURF LAUNDRY POWDER SUNSHINE 1KG	https://www.paknsave.co.nz/shop/product/5210253_ea_000pns
 MOUNTAIN DEW PASSIONFRUIT FRENZY 1.5L	https://www.paknsave.co.nz/shop/product/5020541_ea_000pns
 PAMS WHITE SUGAR 1.5KG	https://www.paknsave.co.nz/shop/product/5003885_ea_000pns
 VALUE COFFEE INSTANT POWDER 90G	https://www.paknsave.co.nz/shop/product/5206293_ea_000pns
 FRISKIES SURFIN TURFIN FAVS 1.4KG	https://www.paknsave.co.nz/shop/product/5335661_ea_000pns
 BLUEBIRD CHIPS ORIGINAL CUT RDY SALT150G	https://www.paknsave.co.nz/shop/product/5010717_ea_000pns
 V GREEN 250ML CAN	https://www.paknsave.co.nz/shop/product/5004703_ea_000pns
 TNCC PARTY MIX 220G	https://www.paknsave.co.nz/shop/product/5036351_ea_000pns
 CADBURY PICNIC BAR 46G	https://www.paknsave.co.nz/shop/product/5004739_ea_000pns
 CAMPBELLS CONDENSED CREAM OF MSHRM 420G	https://www.paknsave.co.nz/shop/product/5009752_ea_000pns
 NESTLE MILO SOFT PACK 310G	https://www.paknsave.co.nz/shop/product/5004634_ea_000pns
 SCHWEPPES SPARKLING LIME 1.5L	https://www.paknsave.co.nz/shop/product/5002411_ea_000pns
 PAMS CAT DRY KIBBLE LAMB CHICKEN 1KG	https://www.paknsave.co.nz/shop/product/5230957_ea_000pns
 PACIFIC CORNED BEEF EXPORT 340G	https://www.paknsave.co.nz/shop/product/5001815_ea_000pns
 MONSTER ENERGY DRINK 500ML	https://www.paknsave.co.nz/shop/product/5007647_ea_000pns
 V SUGARFREE 500ML CAN	https://www.paknsave.co.nz/shop/product/5007644_ea_000pns
 MUSASHI ENERGY DRINK PURPLE GRAPE 500ML	https://www.paknsave.co.nz/shop/product/5292919_ea_000pns
 NESCAFE ORIGINAL COFFEE 180G	https://www.paknsave.co.nz/shop/product/5036448_ea_000pns
 CUDDLY AROMA/RELAXING 1L	https://www.paknsave.co.nz/shop/product/5012788_ea_000pns
 M/MS BAG MILK CHOCOLATE 180G	https://www.paknsave.co.nz/shop/product/5010808_ea_000pns

`;

// Convert the raw list to objects
const products = rawList
  .trim()
  .split("\n")
  .map(line => {
    // split on tabs or 2+ spaces
    const [name, url] = line.split(/\s{2,}|\t/);

    return {
      name: name.trim(),
      url: url.trim(),
    };
  });

export default products;