/* Bottoms Up shared catalog + sizing engine.
   Used by index.html (shopper fit finder) and fitbar.html (event staff tool).

   fit: straight | skinny | wide | baggy | flare
   rise: mid | high | ultra
   stretch: rigid | some | super
   tier: 1 (<$60) | 2 ($60-160) | 3 ($160+)
   curve: has a dedicated curvy cut (or is cut curvy)
   offset: inches to ADD to true waist when picking tag size
           (positive = runs small / size up; negative = runs generous / size down)
*/
const BOTTOMSUP = (() => {
  const JEANS = [
    {brand:"Old Navy", name:"Extra High-Waisted OG Straight", fit:"straight", rise:"ultra", stretch:"some", tier:1, curve:false, offset:-1,
     why:"The best cheap workhorse straight leg in the game. Runs a touch generous.", price:"$"},
    {brand:"American Eagle", name:"Curvy Dream Jean", fit:"skinny", rise:"high", stretch:"super", tier:1, curve:true, offset:0,
     why:"Cut with a smaller waist-to-hip ratio — the waist gap solver at mall prices.", price:"$"},
    {brand:"American Eagle", name:"Baggy Wide-Leg", fit:"baggy", rise:"mid", stretch:"some", tier:1, curve:false, offset:0,
     why:"Slouchy without being shapeless. TikTok's favorite for a reason.", price:"$"},
    {brand:"Gap", name:"'90s Loose", fit:"baggy", rise:"high", stretch:"rigid", tier:1, curve:false, offset:0,
     why:"That borrowed-from-the-90s ease. True vintage attitude, current sizing.", price:"$"},
    {brand:"Wrangler", name:"Wanderer 622 High Rise", fit:"straight", rise:"high", stretch:"rigid", tier:1, curve:false, offset:1,
     why:"Sturdy heritage denim that breaks in beautifully. Rigid, so give the waist room.", price:"$"},
    {brand:"Levi's", name:"501 Original", fit:"straight", rise:"high", stretch:"rigid", tier:2, curve:false, offset:1,
     why:"The blueprint. Shrink-to-fit heritage means you buy a size up and let them mold to you.", price:"$$"},
    {brand:"Levi's", name:"Ribcage Straight Ankle", fit:"straight", rise:"ultra", stretch:"some", tier:2, curve:false, offset:0,
     why:"The highest rise Levi's makes — waist-snatching with a clean straight leg.", price:"$$"},
    {brand:"Levi's", name:"726 High Rise Flare", fit:"flare", rise:"high", stretch:"some", tier:2, curve:false, offset:0,
     why:"'70s flare with modern stretch. Made for boots and main-character energy.", price:"$$"},
    {brand:"Madewell", name:"The Perfect Vintage Jean", fit:"straight", rise:"high", stretch:"some", tier:2, curve:true, offset:0,
     why:"Broken-in vintage feel, and the Curvy version genuinely fixes the waist gap.", price:"$$"},
    {brand:"Abercrombie", name:"Curve Love '90s Straight", fit:"straight", rise:"ultra", stretch:"some", tier:2, curve:true, offset:-1,
     why:"An extra 2\" through hip & thigh with a nipped waist. The internet's waist-gap MVP. Runs generous — consider sizing down.", price:"$$"},
    {brand:"Abercrombie", name:"Ultra High Rise Wide Leg", fit:"wide", rise:"ultra", stretch:"some", tier:2, curve:true, offset:-1,
     why:"Floor-sweeping drama, office-appropriate polish. Also comes in Curve Love.", price:"$$"},
    {brand:"Everlane", name:"The Way-High® Jean", fit:"straight", rise:"ultra", stretch:"rigid", tier:2, curve:false, offset:1,
     why:"Clean, rigid, architectural. Structured denim that holds its shape all day.", price:"$$"},
    {brand:"Universal Standard", name:"Etta High Rise Straight", fit:"straight", rise:"high", stretch:"some", tier:2, curve:true, offset:0,
     why:"Sizes 00–40 with the same great cut across every one. Radically size-inclusive.", price:"$$"},
    {brand:"Good American", name:"Good Legs Skinny", fit:"skinny", rise:"high", stretch:"super", tier:3, curve:true, offset:0,
     why:"Engineered for curves — sculpting stretch, zero gap, zero knee bagging.", price:"$$$"},
    {brand:"Good American", name:"Good '90s Relaxed", fit:"baggy", rise:"high", stretch:"some", tier:3, curve:true, offset:0,
     why:"Relaxed through the leg, still fitted at the waist. Curve-first pattern-making.", price:"$$$"},
    {brand:"AGOLDE", name:"'90s Pinch Waist", fit:"straight", rise:"ultra", stretch:"rigid", tier:3, curve:false, offset:1,
     why:"The cool-girl jean. Rigid and runs small — size up and thank us later.", price:"$$$"},
    {brand:"AGOLDE", name:"Riley Straight Crop", fit:"straight", rise:"high", stretch:"rigid", tier:3, curve:false, offset:1,
     why:"Cropped, structured, perfectly baggy-slim. Rigid denim: size up.", price:"$$$"},
    {brand:"Frame", name:"Le High Straight", fit:"straight", rise:"high", stretch:"some", tier:3, curve:false, offset:0,
     why:"Soft, polished, elongating. The jean that passes at nice dinners.", price:"$$$"},
    {brand:"Paige", name:"Flaunt Bombshell", fit:"skinny", rise:"ultra", stretch:"super", tier:3, curve:true, offset:0,
     why:"Sculpting super-stretch that keeps its shape wear after wear.", price:"$$$"},
    {brand:"Mother", name:"The Weekender Flare", fit:"flare", rise:"high", stretch:"some", tier:3, curve:false, offset:0,
     why:"Buttery flare with serious leg-for-days effect. A splurge that earns it.", price:"$$$"},
  ];

  /* US size lookup: [trueWaistUpperBound, "US label"] */
  const US_SIZES = [[24,"00"],[25,"0"],[26,"2"],[27,"4"],[28,"6"],[29,"8"],[30,"10"],[31.5,"12"],[33,"14"],[35,"16"],[37,"18"],[39,"20"],[41,"22"],[43,"24"],[99,"26+"]];
  const usSize = w => US_SIZES.find(([max]) => w <= max)[1];

  const INSEAMS = {
    petite:{label:"petite / cropped lengths (26–28\" inseam)", note:"Look for 'petite' or ankle/crop versions"},
    average:{label:"regular lengths (28–30\" inseam)", note:"Standard lengths will hit right"},
    tall:{label:"long lengths (31–34\" inseam)", note:"Look for 'long' or 'tall' versions"},
  };

  const isCurvy = (waist, hip) => (hip - waist) >= 12;

  /* Per-brand size suggestion for a true waist measurement */
  function sizeFor(j, waist, curvy){
    const tag = Math.round(waist + j.offset);
    const us = usSize(waist + j.offset);
    let note = j.offset > 0 ? "Runs small / rigid — already sized up."
             : j.offset < 0 ? "Runs generous — already sized down."
             : "True to size.";
    if(curvy && j.curve) note += " Choose the curvy cut if offered.";
    return {tag, us, note};
  }

  /* Full size sheet across every brand — the Fit Bar's core output */
  function sizeSheet(waist, hip){
    const curvy = isCurvy(waist, hip);
    return JEANS.map(j => ({j, ...sizeFor(j, waist, curvy), curveMatch: curvy && j.curve}));
  }

  return {JEANS, usSize, INSEAMS, isCurvy, sizeFor, sizeSheet};
})();
