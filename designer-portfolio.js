(()=>{
  const DESIGNERS=[
    {
      id:"queenie",
      name:"Queenie",
      role:"Designer",
      photo:"team/queenie.jpg",
      bio:"Pretty is never enough—it has to make sense too. Queenie obsesses over the small functional details that make a home feel calm and effortless to live in every day.",
      tags:["Detail-conscious","Beautiful & practical"],
      projects:[
        {
          id:"walnut-herringbone",
          category:"hdb",
          property:"4-room BTO",
          address:"99A Circuit Road",
          name:"Walnut & Herringbone",
          pos:"50% 50%",
          images:[
            "projects/99a-circuit-road/99a-circuit-road-1.jpg?v=t1222",
            "projects/99a-circuit-road/99a-circuit-road-2.jpg?v=t1222",
            "projects/99a-circuit-road/99a-circuit-road-3.jpg?v=t1222",
            "projects/99a-circuit-road/99a-circuit-road-4.jpg?v=t1222"
          ]
        },
        {
          id:"travertine-arch",
          category:"hdb",
          property:"4-room BTO",
          address:"532A Bishan",
          name:"Travertine Arch",
          pos:"50% 50%",
          images:[
            "projects/532a-bishan/532a-bishan-1.jpg?v=t1222",
            "projects/532a-bishan/532a-bishan-2.jpg?v=t1222",
            "projects/532a-bishan/532a-bishan-3.jpg?v=t1222",
            "projects/532a-bishan/532a-bishan-4.jpg?v=t1222"
          ]
        },
        {
          id:"gathering-nook",
          category:"hdb",
          property:"5-room BTO",
          address:"588A Costa Grove",
          name:"Piano & Hearth",
          pos:"50% 55%",
          images:[
            "5-room-BTO-package-images/588A-Costa-Grove-warm-minimalist/588A-Costa-Grove-warm-minimalist-1.jpg?v=c1222",
            "5-room-BTO-package-images/588A-Costa-Grove-warm-minimalist/588A-Costa-Grove-warm-minimalist-2.jpg?v=c1222",
            "5-room-BTO-package-images/588A-Costa-Grove-warm-minimalist/588A-Costa-Grove-warm-minimalist-3.jpg?v=c1222",
            "5-room-BTO-package-images/588A-Costa-Grove-warm-minimalist/588A-Costa-Grove-warm-minimalist-4.jpg?v=c1222"
          ]
        },
        {
          id:"quiet-limestone",
          category:"condo",
          property:"Condo",
          address:"Grand Dunman",
          name:"Quiet Limestone",
          pos:"50% 50%",
          images:[
            "projects/grand-dunman/grand-dunman-1.jpg?v=t1222",
            "projects/grand-dunman/grand-dunman-2.jpg?v=t1222",
            "projects/grand-dunman/grand-dunman-3.jpg",
            "projects/grand-dunman/grand-dunman-4.jpg?v=t1222"
          ]
        },
        {
          id:"sculpted-wave",
          category:"hdb",
          property:"HDB Resale",
          address:"52 Strathmore Avenue",
          name:"Sculpted Wave",
          pos:"50% 52%",
          images:[
            "projects/52-strathmore/52-strathmore-1.jpg?v=t1222",
            "projects/52-strathmore/52-strathmore-2.jpg?v=t1222",
            "projects/52-strathmore/52-strathmore-3.jpg?v=t1222",
            "projects/52-strathmore/52-strathmore-4.jpg?v=t1222"
          ]
        },
        {
          id:"warm-sanctuary",
          category:"hdb",
          property:"4-room BTO",
          address:"402B Toa Payoh",
          name:"Warm Sanctuary",
          pos:"50% 50%",
          images:[
            "projects/402b-toa-payoh/402b-toa-payoh-1.jpg?v=t1222",
            "projects/402b-toa-payoh/402b-toa-payoh-2.jpg?v=t1222",
            "projects/402b-toa-payoh/402b-toa-payoh-3.jpg?v=t1222",
            "projects/402b-toa-payoh/402b-toa-payoh-4.jpg?v=t1222"
          ]
        },
        {
          id:"walnut-vein",
          category:"landed",
          property:"Landed",
          address:"Jalan Indah",
          name:"Walnut & Vein",
          pos:"50% 50%",
          images:[
            "projects/jalan-indah/jalan-indah-1.jpg?v=t1222",
            "projects/jalan-indah/jalan-indah-2.jpg?v=t1222",
            "projects/jalan-indah/jalan-indah-3.jpg?v=t1222",
            "projects/jalan-indah/jalan-indah-4.jpg?v=t1222"
          ]
        },
        {
          id:"shaker-vein",
          category:"hdb",
          property:"4-room BTO",
          address:"97B Circuit Road",
          name:"Shaker & Vein",
          pos:"50% 50%",
          images:[
            "projects/97b-circuit-road/97b-circuit-road-1.jpg?v=t1222",
            "projects/97b-circuit-road/97b-circuit-road-2.jpg?v=t1222",
            "projects/97b-circuit-road/97b-circuit-road-3.jpg?v=t1222",
            "projects/97b-circuit-road/97b-circuit-road-4.jpg?v=t1222"
          ]
        },
        {
          id:"copen-ivory",
          category:"condo",
          property:"Condo",
          address:"Copen Grand",
          name:"Copen Ivory",
          pos:"50% 50%",
          images:[
            "projects/copen-grand/copen-grand-1.jpg?v=t1222",
            "projects/copen-grand/copen-grand-2.jpg?v=t1222",
            "projects/copen-grand/copen-grand-3.jpg?v=t1222",
            "projects/copen-grand/copen-grand-4.jpg?v=t1222"
          ]
        },
        {
          id:"ribbon-cove",
          category:"hdb",
          property:"4-room BTO",
          address:"967A Tampines Street 96",
          name:"Ribbon Cove",
          pos:"50% 48%",
          images:[
            "projects/967a-tampines/967a-tampines-1.jpg?v=t1222",
            "projects/967a-tampines/967a-tampines-2.jpg?v=t1222",
            "projects/967a-tampines/967a-tampines-3.jpg?v=t1222",
            "projects/967a-tampines/967a-tampines-4.jpg?v=t1222"
          ]
        },
        {
          id:"espresso-noir",
          category:"hdb",
          property:"4-room BTO",
          address:"325A Tengah Garden Walk",
          name:"Espresso Noir",
          pos:"50% 50%",
          images:[
            "projects/325a-tengah/325a-tengah-1.jpg?v=t1222",
            "projects/325a-tengah/325a-tengah-2.jpg?v=t1222",
            "projects/325a-tengah/325a-tengah-3.jpg?v=t1222",
            "projects/325a-tengah/325a-tengah-4.jpg?v=t1222"
          ]
        },
        {
          id:"arch-credenza",
          category:"hdb",
          property:"5-room BTO",
          address:"665C Tampines Street 64",
          name:"Arch Credenza",
          pos:"50% 50%",
          images:[
            "projects/665c-tampines/665c-tampines-1.jpg?v=t1222",
            "projects/665c-tampines/665c-tampines-2.jpg?v=t1222",
            "projects/665c-tampines/665c-tampines-3.jpg?v=t1222",
            "projects/665c-tampines/665c-tampines-4.jpg?v=t1222"
          ]
        },
        {
          id:"navy-marble",
          category:"hdb",
          property:"5-room BTO",
          address:"965D Tampines Street 96",
          name:"Navy & Marble",
          pos:"50% 50%",
          images:[
            "projects/965d-tampines/965d-tampines-1.jpg?v=t1222",
            "projects/965d-tampines/965d-tampines-2.jpg?v=t1222",
            "projects/965d-tampines/965d-tampines-3.jpg?v=t1222",
            "projects/965d-tampines/965d-tampines-4.jpg?v=t1222"
          ]
        },
        {
          id:"amber-teal",
          category:"hdb",
          property:"HDB Resale",
          address:"10 Jalan Kukoh",
          name:"Amber & Teal",
          pos:"50% 52%",
          images:[
            "projects/10-jalan-kukoh/10-jalan-kukoh-1.jpg?v=t1222",
            "projects/10-jalan-kukoh/10-jalan-kukoh-2.jpg?v=t1222",
            "projects/10-jalan-kukoh/10-jalan-kukoh-3.jpg?v=t1222",
            "projects/10-jalan-kukoh/10-jalan-kukoh-4.jpg?v=t1222"
          ]
        },
        {
          id:"cloud-walnut",
          category:"hdb",
          property:"HDB Resale",
          address:"117C Rivervale Drive",
          name:"Cloud & Walnut",
          pos:"50% 55%",
          images:[
            "projects/117c-rivervale/117c-rivervale-1.jpg?v=t1222",
            "projects/117c-rivervale/117c-rivervale-2.jpg?v=t1222",
            "projects/117c-rivervale/117c-rivervale-3.jpg?v=t1222",
            "projects/117c-rivervale/117c-rivervale-4.jpg?v=t1222"
          ]
        },
        {
          id:"copen-cove",
          category:"condo",
          property:"Condo",
          address:"Copen Grand · Tengah",
          name:"Copen Cove",
          pos:"50% 50%",
          images:[
            "projects/51-tengah-copen/51-tengah-copen-1.jpg?v=t1222",
            "projects/51-tengah-copen/51-tengah-copen-2.jpg?v=t1222",
            "projects/51-tengah-copen/51-tengah-copen-3.jpg?v=t1222",
            "projects/51-tengah-copen/51-tengah-copen-4.jpg?v=t1222"
          ]
        },
        {
          id:"halo-mirror",
          category:"hdb",
          property:"5-room BTO",
          address:"961B Tampines",
          name:"Halo Mirror",
          pos:"50% 50%",
          images:[
            "projects/961b-tampines/961b-tampines-1.jpg?v=t1222",
            "projects/961b-tampines/961b-tampines-2.jpg?v=t1222",
            "projects/961b-tampines/961b-tampines-3.jpg?v=t1222",
            "projects/961b-tampines/961b-tampines-4.jpg?v=t1222"
          ]
        },
        {
          id:"luminous-bay",
          category:"hdb",
          property:"5-room BTO",
          address:"216A Tengah Garden Avenue",
          name:"Luminous Bay",
          pos:"50% 50%",
          images:[
            "projects/216a-tengah/216a-tengah-1.jpg?v=t1222",
            "projects/216a-tengah/216a-tengah-2.jpg?v=t1222",
            "projects/216a-tengah/216a-tengah-3.jpg?v=t1222",
            "projects/216a-tengah/216a-tengah-4.jpg?v=t1222"
          ]
        },
        {
          id:"curved-linen",
          category:"hdb",
          property:"4-room BTO",
          address:"118A Plantation Crescent",
          name:"Curved Linen",
          pos:"50% 55%",
          images:[
            "projects/118a-plantation/118a-plantation-1.jpg?v=t1222",
            "projects/118a-plantation/118a-plantation-2.jpg?v=t1222",
            "projects/118a-plantation/118a-plantation-3.jpg?v=t1222",
            "projects/118a-plantation/118a-plantation-4.jpg?v=t1222"
          ]
        },
        {
          id:"pebble-curve",
          category:"hdb",
          property:"4-room BTO",
          address:"970A Tampines Street 96",
          name:"Pebble Curve",
          pos:"50% 52%",
          images:[
            "projects/970a-tampines/970a-tampines-1.jpg?v=t1222",
            "projects/970a-tampines/970a-tampines-2.jpg?v=t1222",
            "projects/970a-tampines/970a-tampines-3.jpg?v=t1222",
            "projects/970a-tampines/970a-tampines-4.jpg?v=t1222"
          ]
        },
        {
          id:"fluted-island",
          category:"hdb",
          property:"HDB Resale",
          address:"679A Punggol Drive",
          name:"Fluted Island",
          pos:"50% 55%",
          images:[
            "projects/679a-punggol/679a-punggol-1.jpg?v=t1222",
            "projects/679a-punggol/679a-punggol-2.jpg?v=t1222",
            "projects/679a-punggol/679a-punggol-3.jpg?v=t1222",
            "projects/679a-punggol/679a-punggol-4.jpg?v=t1222"
          ]
        },
        {
          id:"open-arc",
          category:"hdb",
          property:"3-room BTO",
          address:"483C Yishun Grove",
          name:"Open Arc",
          pos:"34% 50%",
          images:[
            "3-room/483C-Yishun-Grove-Warm-Minimalist/483C-Yishun-Grove-Warm-Minimalist-2.png",
            "3-room/483C-Yishun-Grove-Warm-Minimalist/483C-Yishun-Grove-Warm-Minimalist-3.png",
            "3-room/483C-Yishun-Grove-Warm-Minimalist/483C-Yishun-Grove-Warm-Minimalist-4.png",
            "3-room/483C-Yishun-Grove-Warm-Minimalist/483C-Yishun-Grove-Warm-Minimalist-1.png"
          ]
        }
      ]
    },
    {
      id:"xueqi",
      name:"Xue Qi",
      role:"Designer",
      photo:"team/xueqi.jpg",
      bio:"Always looking at how a space can work better, not just look prettier—exploring layouts, flow and carpentry details until the entire home feels natural.",
      tags:["Explorative","Considered","Function-led"],
      projects:[
        {
          id:"cream-charcoal",
          category:"hdb",
          property:"4-room BTO",
          address:"400A Tampines Street 41",
          name:"Cream & Charcoal",
          pos:"50% 50%",
          images:[
            "projects/400a-tampines/400a-tampines-1.jpg",
            "projects/400a-tampines/400a-tampines-2.jpg",
            "projects/400a-tampines/400a-tampines-4.jpg"
          ]
        },
        {
          id:"sand-cocoa",
          category:"hdb",
          property:"4-room BTO",
          address:"535A Bishan Street 13",
          name:"Sand & Cocoa",
          pos:"50% 50%",
          images:[
            "projects/535a-bishan/535a-bishan-1.jpg",
            "projects/535a-bishan/535a-bishan-2.jpg?v=t1222",
            "projects/535a-bishan/535a-bishan-3.jpg?v=t1222",
            "projects/535a-bishan/535a-bishan-4.jpg"
          ]
        },
        {
          id:"emerald-walnut",
          category:"hdb",
          property:"4-room BTO",
          address:"289C Toh Guan Road",
          name:"Emerald & Walnut",
          pos:"50% 50%",
          images:[
            "projects/289c-toh-guan/289c-toh-guan-1.jpg",
            "projects/289c-toh-guan/289c-toh-guan-2.jpg",
            "projects/289c-toh-guan/289c-toh-guan-3.jpg",
            "projects/289c-toh-guan/289c-toh-guan-4.jpg"
          ]
        },
        {
          id:"ink-mosaic",
          category:"hdb",
          property:"4-room BTO",
          address:"535B Bishan Street 13",
          name:"Ink & Mosaic",
          pos:"50% 50%",
          images:[
            "projects/535b-bishan/535b-bishan-1.jpg",
            "projects/535b-bishan/535b-bishan-2.jpg",
            "projects/535b-bishan/535b-bishan-3.jpg",
            "projects/535b-bishan/535b-bishan-4.jpg"
          ]
        },
        {
          id:"oak-calm",
          category:"hdb",
          property:"2-room Flexi",
          address:"95A Circuit Road",
          name:"Oak & Calm",
          pos:"50% 50%",
          images:[
            "projects/95a-circuit-road/95a-circuit-road-1.jpg",
            "projects/95a-circuit-road/95a-circuit-road-2.jpg",
            "projects/95a-circuit-road/95a-circuit-road-3.jpg"
          ]
        },
        {
          id:"cement-glow",
          category:"hdb",
          property:"4-room BTO",
          address:"97A Circuit Road",
          name:"Cement & Glow",
          pos:"50% 50%",
          images:[
            "projects/97a-circuit-road/97a-circuit-road-1.jpg?v=2",
            "projects/97a-circuit-road/97a-circuit-road-2.jpg?v=t1222",
            "projects/97a-circuit-road/97a-circuit-road-3.jpg?v=2",
            "projects/97a-circuit-road/97a-circuit-road-4.jpg"
          ]
        },
        {
          id:"hidden-vanity",
          category:"hdb",
          property:"4-room BTO",
          address:"532A Bishan Street 14",
          name:"Hidden Vanity",
          pos:"50% 50%",
          images:[
            "projects/532a-bishan-vanity/532a-bishan-vanity-1.jpg",
            "projects/532a-bishan-vanity/532a-bishan-vanity-2.jpg",
            "projects/532a-bishan-vanity/532a-bishan-vanity-3.jpg",
            "projects/532a-bishan-vanity/532a-bishan-vanity-4.jpg"
          ]
        },
        {
          id:"sage-oak",
          category:"hdb",
          property:"4-room BTO",
          address:"532B Bishan Street 14",
          name:"Sage & Oak",
          pos:"50% 50%",
          images:[
            "projects/532b-bishan/532b-bishan-1.jpg?v=2",
            "projects/532b-bishan/532b-bishan-2.jpg?v=t1222",
            "projects/532b-bishan/532b-bishan-3.jpg?v=t1222",
            "projects/532b-bishan/532b-bishan-4.jpg?v=t1222"
          ]
        }
      ]
    },
    {
      id:"chong",
      name:"Chong",
      role:"Founder",
      photo:"team/chong.jpg",
      bio:"Often referred to as our very own “Renovation Wikipedia”, Chong brings deep hands-on knowledge across carpentry, tiling, electrical, plumbing and site problem-solving—ensuring every design looks refined and works seamlessly in real life.",
      tags:["Practical","Quality-driven","Hands-on"],
      projects:[
        {
          id:"warm-taupe",
          category:"condo",
          property:"Condo",
          address:"Austville Residences",
          name:"Warm Taupe",
          pos:"50% 50%",
          images:[
            "projects/austville-residences/austville-residences-1.jpg?v=t1222",
            "projects/austville-residences/austville-residences-2.jpg?v=t1222",
            "projects/austville-residences/austville-residences-3.jpg?v=t1222",
            "projects/austville-residences/austville-residences-4.jpg?v=t1222"
          ]
        },
        {
          id:"bright-oak",
          category:"condo",
          property:"Condo",
          address:"The Lakefront Residences",
          name:"Bright Oak",
          pos:"50% 50%",
          images:[
            "projects/lakefront-residences/lakefront-residences-1.jpg",
            "projects/lakefront-residences/lakefront-residences-2.jpg",
            "projects/lakefront-residences/lakefront-residences-3.jpg",
            "projects/lakefront-residences/lakefront-residences-4.jpg"
          ]
        },
        {
          id:"curved-cream",
          category:"hdb",
          property:"HDB Resale",
          address:"630 Jurong West",
          name:"Curved Cream",
          pos:"50% 50%",
          images:[
            "projects/630-jurong-west/630-jurong-west-1.jpg",
            "projects/630-jurong-west/630-jurong-west-2.jpg?v=t1222",
            "projects/630-jurong-west/630-jurong-west-3.jpg",
            "projects/630-jurong-west/630-jurong-west-4.jpg?v=t1222"
          ]
        },
        {
          id:"monolith-slate",
          category:"hdb",
          property:"HDB Resale",
          address:"Blk 126A",
          name:"Monolith Slate",
          pos:"50% 48%",
          images:[
            "projects/126a-bto/126a-bto-1.jpg?v=t1222",
            "projects/126a-bto/126a-bto-2.jpg?v=t1222",
            "projects/126a-bto/126a-bto-3.jpg?v=t1222",
            "projects/126a-bto/126a-bto-4.jpg?v=t1222"
          ]
        },
        {
          id:"terracotta-breeze",
          category:"hdb",
          property:"4-room BTO",
          address:"308B Tengah Park Avenue",
          name:"Terracotta Breeze",
          pos:"50% 50%",
          images:[
            "projects/308b-tengah/308b-tengah-1.jpg?v=t1222",
            "projects/308b-tengah/308b-tengah-2.jpg?v=t1222",
            "projects/308b-tengah/308b-tengah-3.jpg?v=t1222"
          ]
        },
        {
          id:"walnut-suite",
          category:"condo",
          property:"Condo",
          address:"The Esparis",
          name:"Walnut Suite",
          pos:"50% 50%",
          images:[
            "projects/the-esparis/the-esparis-1.jpg?v=t1222",
            "projects/the-esparis/the-esparis-2.jpg",
            "projects/the-esparis/the-esparis-3.jpg",
            "projects/the-esparis/the-esparis-4.jpg"
          ]
        }
      ]
    },
    {
      id:"daniel",
      name:"Daniel",
      role:"Designer",
      photo:"team/daniel.jpg",
      bio:"Creates spaces that feel genuinely personal—thoughtfully shaped around each homeowner’s lifestyle, routines and vision, balancing aesthetic warmth with everyday practicality.",
      tags:["Personal","Lifestyle-led","Practical"],
      projects:[
        {
          id:"veined-stone",
          category:"landed",
          property:"Landed",
          address:"Tai Keng Garden",
          name:"Veined Stone",
          pos:"50% 45%",
          images:[
            "projects/tai-keng-garden/tai-keng-garden-1.jpg",
            "projects/tai-keng-garden/tai-keng-garden-2.jpg?v=t1222",
            "projects/tai-keng-garden/tai-keng-garden-3.jpg",
            "projects/tai-keng-garden/tai-keng-garden-4.jpg?v=t1222"
          ]
        },
        {
          id:"dressing-room",
          category:"hdb",
          property:"HDB Resale",
          address:"724 Clementi West Street 2",
          name:"The Dressing Room",
          pos:"50% 50%",
          images:[
            "projects/724-clementi/724-clementi-1.jpg?v=t1222",
            "projects/724-clementi/724-clementi-2.jpg?v=t1222",
            "projects/724-clementi/724-clementi-3.jpg?v=t1222",
            "projects/724-clementi/724-clementi-4.jpg"
          ]
        },
        {
          id:"midnight-island",
          category:"hdb",
          property:"5-room BTO",
          address:"965A Tampines Street 96",
          name:"Midnight Island",
          pos:"50% 50%",
          images:[
            "projects/965a-tampines/965a-tampines-1.jpg",
            "projects/965a-tampines/965a-tampines-2.jpg",
            "projects/965a-tampines/965a-tampines-3.jpg",
            "projects/965a-tampines/965a-tampines-4.jpg"
          ]
        },
        {
          id:"quiet-arch",
          category:"hdb",
          property:"3-room BTO",
          address:"306B Tengah Drive",
          name:"Dark Timber",
          pos:"50% 50%",
          images:[
            "3-room/306B-Tengah-Drive-Modern-Contemporary/306B-Tengah-Drive-Modern-Contemporary-01.png",
            "3-room/306B-Tengah-Drive-Modern-Contemporary/306B-Tengah-Drive-Modern-Contemporary-02.png",
            "3-room/306B-Tengah-Drive-Modern-Contemporary/306B-Tengah-Drive-Modern-Contemporary-03.png",
            "3-room/306B-Tengah-Drive-Modern-Contemporary/306B-Tengah-Drive-Modern-Contemporary-04.png"
          ]
        },
        {
          id:"amber-glass",
          category:"hdb",
          property:"HDB Resale",
          address:"305D Anchorvale Link",
          name:"Amber Glass",
          pos:"50% 50%",
          images:[
            "projects/305d-anchorvale/305d-anchorvale-1.jpg",
            "projects/305d-anchorvale/305d-anchorvale-2.jpg",
            "projects/305d-anchorvale/305d-anchorvale-3.jpg?v=t1222",
            "projects/305d-anchorvale/305d-anchorvale-4.jpg?v=t1222"
          ]
        }
      ]
    },
    {
      id:"pengfei",
      name:"Pengfei",
      role:"Designer",
      photo:"team/pengfei.jpg",
      bio:"Approaches each home with fresh eyes—exploring unexpected ideas and thoughtful spatial touches that make every residence uniquely meaningful.",
      tags:["Explorative","Individual","Meaningful"],
      projects:[
        {
          id:"walnut-marble",
          category:"condo",
          property:"Condo",
          address:"Margaret Ville",
          name:"Walnut & Marble",
          pos:"50% 50%",
          images:[
            "projects/margaret-ville/margaret-ville-1.jpg?v=t1222",
            "projects/margaret-ville/margaret-ville-2.jpg?v=t1222",
            "projects/margaret-ville/margaret-ville-3.jpg",
            "projects/margaret-ville/margaret-ville-4.jpg"
          ]
        }
      ]
    },
    {
      id:"shan",
      name:"Shan",
      role:"Senior Designer",
      photo:"team/shan.jpg",
      bio:"Give him an awkward corner and he will find a way to make it work. With an architectural background, Shan loves turning challenging layouts into clever, functional homes.",
      tags:["Space-efficient","Function-led"],
      projects:[
        {
          id:"soft-arch",
          category:"condo",
          property:"Condo",
          address:"113A Pasir Ris Grove",
          name:"Soft Arch",
          pos:"50% 50%",
          images:[
            "projects/113a-pasir-ris-grove/113a-pasir-ris-grove-1.jpg?v=t1222",
            "projects/113a-pasir-ris-grove/113a-pasir-ris-grove-2.jpg?v=t1222",
            "projects/113a-pasir-ris-grove/113a-pasir-ris-grove-3.jpg",
            "projects/113a-pasir-ris-grove/113a-pasir-ris-grove-4.jpg?v=t1222"
          ]
        },
        {
          id:"quiet-olive",
          category:"hdb",
          property:"4-room BTO",
          address:"134A Tengah Garden Avenue",
          name:"Quiet Olive",
          pos:"50% 50%",
          images:[
            "projects/134a-tengah/134a-tengah-1.jpg",
            "projects/134a-tengah/134a-tengah-2.jpg",
            "projects/134a-tengah/134a-tengah-3.jpg",
            "projects/134a-tengah/134a-tengah-4.jpg?v=t1222"
          ]
        }
      ]
    },
    {
      id:"lucas",
      name:"Lucas",
      role:"Designer",
      photo:"team/lucas.jpg",
      bio:"Turns homeowner ideas into real, livable spaces with a straightforward, honest and practical approach—“what you see is what you get.”",
      tags:["Simple","Honest","Practical"],
      projects:[
        {
          id:"timber-arch",
          category:"hdb",
          property:"4-room BTO",
          address:"224A Mount Vernon",
          name:"Timber Arch",
          pos:"50% 50%",
          images:[
            "projects/224a-mount-vernon/224a-mount-vernon-1.jpg",
            "projects/224a-mount-vernon/224a-mount-vernon-2.jpg",
            "projects/224a-mount-vernon/224a-mount-vernon-3.jpg?v=t1222",
            "projects/224a-mount-vernon/224a-mount-vernon-4.jpg?v=2"
          ]
        },
        {
          id:"walnut-chalk",
          category:"hdb",
          property:"3-room BTO",
          address:"75B Circuit Road",
          name:"Walnut & Chalk",
          pos:"50% 50%",
          images:[
            "projects/75b-circuit/75b-circuit-1.jpg",
            "projects/75b-circuit/75b-circuit-2.jpg",
            "projects/75b-circuit/75b-circuit-3.jpg",
            "projects/75b-circuit/75b-circuit-4.jpg?v=t1222"
          ]
        }
      ]
    },
    {
      id:"vincy",
      name:"Vincy",
      role:"Designer",
      photo:"team/vincy.jpg",
      bio:"Backed by 10 years of experience in lighting and bathrooms, Vincy brings deep product and illumination expertise into creating warm, well-resolved spaces.",
      tags:["Lighting-led","Detail-conscious","Practical"],
      projects:[
        {
          id:"curved-cove",
          category:"hdb",
          property:"HDB Resale",
          address:"Blk 824",
          name:"Curved Cove",
          pos:"50% 50%",
          images:[
            "projects/824-hdb/824-hdb-1.jpg?v=t1222",
            "projects/824-hdb/824-hdb-2.jpg?v=t1222",
            "projects/824-hdb/824-hdb-3.jpg?v=2",
            "projects/824-hdb/824-hdb-4.jpg?v=t1222"
          ]
        }
      ]
    }
  ];

  const host=document.getElementById('designer-root');
  if(!host)return;
  const id=(host.dataset.designer||new URLSearchParams(location.search).get('id')||'queenie').toLowerCase();
  const designer=DESIGNERS.find(d=>d.id===id)||DESIGNERS[0];
  document.title=`${designer.name} — Portfolio · Woodates`;

  window.WOODATES_PROJECTS=designer.projects.map(p=>({
    id:p.id,
    property:p.property,
    address:p.address,
    name:p.name,
    designer:{id:designer.id,name:designer.name},
    images:p.images
  }));

  const categories=[...new Set(designer.projects.map(p=>p.category))];
  const showFilters=categories.length>1;
  const countLabel=n=>String(n).padStart(2,'0')+(n===1?' home':' homes');

  const filterHtml=showFilters
    ? `<div class="id-filters" role="group" aria-label="Filter projects by property type">
        <button class="filter-btn" type="button" data-filter="all" aria-pressed="true">All <span>${String(designer.projects.length).padStart(2,'0')}</span></button>
        ${categories.map(cat=>{
          const cnt=designer.projects.filter(p=>p.category===cat).length;
          const label=cat==='hdb'?'HDB':cat.charAt(0).toUpperCase()+cat.slice(1);
          return `<button class="filter-btn" type="button" data-filter="${cat}" aria-pressed="false">${label} <span>${String(cnt).padStart(2,'0')}</span></button>`;
        }).join('')}
      </div>`
    : `<span class="eyebrow" style="color:#a5a8a0">Selected works by ${designer.name}</span>`;

  const projectsHtml=designer.projects.map((p,i)=>`
    <article class="project" data-category="${p.category}">
      <img src="${p.images[0]}" alt="${p.name} at ${p.address}" style="object-position:${p.pos||'50% 50%'}"${i>0?' loading="lazy"':''}>
      <button class="project-trigger" type="button" data-project="${p.id}" aria-label="View ${p.name} at ${p.address}"></button>
      <div class="project-copy">
        <span class="eyebrow">${p.property} · ${p.address}</span>
        <h2>${p.name}</h2>
        <span class="project-view">View home · ${String(p.images.length).padStart(2,'0')} photos ↗</span>
      </div>
    </article>`).join('');

  const others=DESIGNERS.filter(d=>d.id!==designer.id);
  const othersHtml=others.map(o=>`
    <a class="id-other-card" href="${o.id}.html">
      <div class="id-other-photo"><img src="${o.photo}" alt="${o.name} — ${o.role} at Woodates" loading="lazy"></div>
      <div class="id-other-name"><span>${o.name}</span><span>↗</span></div>
      <span class="id-other-role">${o.role}</span>
    </a>`).join('');

  host.innerHTML=`
    <section class="id-hero">
      <a class="id-breadcrumb" href="portfolio-immersive.html">← All Projects</a>
      <div class="id-profile">
        <div class="id-portrait"><img src="${designer.photo}" alt="${designer.name} — ${designer.role} at Woodates"></div>
        <div class="id-info">
          <span class="id-role">${designer.role} · Woodates</span>
          <h1 class="id-name">${designer.name}.</h1>
          <p class="id-bio">${designer.bio}</p>
          <div class="id-tags">${designer.tags.map(t=>`<span>${t}</span>`).join('')}</div>
        </div>
      </div>
      <div class="id-bar">
        ${filterHtml}
        <span class="id-count" id="project-count" aria-live="polite">${countLabel(designer.projects.length)}</span>
      </div>
    </section>
    <section id="projects">${projectsHtml}</section>
    <section class="id-others">
      <div class="id-others-head">
        <div><span class="eyebrow">Woodates Design Team</span><h2>Other designers.</h2></div>
        <a class="id-others-all" href="portfolio-immersive.html">Explore all Woodates projects ↗</a>
      </div>
      <div class="id-others-grid">${othersHtml}</div>
    </section>
    <section class="closing" id="contact">
      <span class="eyebrow">Your home can feel like yours</span>
      <h2>Start with a<br>conversation.</h2>
      <a href="https://wa.me/6589788101" target="_blank" rel="noopener"><span>Schedule a planning call</span><span>↗</span></a>
    </section>`;

  if(showFilters){
    const btns=[...host.querySelectorAll('.filter-btn')];
    const cards=[...host.querySelectorAll('#projects .project')];
    const countEl=document.getElementById('project-count');
    btns.forEach(btn=>btn.addEventListener('click',()=>{
      const f=btn.dataset.filter;
      let vis=0;
      cards.forEach(c=>{const m=f==='all'||c.dataset.category===f;c.classList.toggle('is-hidden',!m);if(m)vis++});
      btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===f)));
      countEl.textContent=countLabel(vis);
    }));
  }
})();
