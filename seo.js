export const origin = 'https://www.roofinggiantszw.co.zw';
const business = 'Roofing Giants & Ceiling Giants';
const provider = {
  '@type': 'LocalBusiness', '@id': origin + '/#business',
  name: business, url: origin + '/',
  telephone: '+263777259302',
  email: 'roofinggiantsmarketing@gmail.com',
  address: {
    '@type': 'PostalAddress', streetAddress: '56 Edinburgh Road, Borrowdale',
    addressLocality: 'Harare', addressRegion: 'Harare', addressCountry: 'ZW'
  },
  areaServed: { '@type': 'City', name: 'Harare' },
  brand: ['Roofing Giants', 'Ceiling Giants'].map(name => ({'@type':'Brand',name}))
};

export const pages = {
  '/': {
    kind: '', title: 'Roofing Giants & Ceiling Giants | Harare Contractors',
    description: 'Roofing Giants and Ceiling Giants supply, install and repair roofs and ceilings in Harare. Visit us at 56 Edinburgh Road, Borrowdale, or request a quote.',
    image: 'roof-aerial', alt: 'Aerial view of a completed metal roof with a central courtyard'
  },
  '/roofing': {
    kind: 'roofing', title: 'Roof Installation & Repairs in Harare | Roofing Giants',
    description: 'Get a roofing quote for a home, school or commercial building in Harare. Explore IBR, Chromadek and tile roofs, repairs, upgrades and replacements.',
    image: 'roof-aerial', alt: 'Aerial view of a completed metal roof with a central courtyard',
    service: 'Roof installation, replacement and repairs'
  },
  '/ceiling': {
    kind: 'ceiling', title: 'Ceiling Installation in Harare | Ceiling Giants',
    description: 'Explore gypsum, PVC, suspended and acoustic ceilings, decorative stretch designs and LED lighting. See actual Ceiling Giants projects and request a quote in Harare.',
    image: 'ceiling-led-tray', alt: 'Recessed ceiling with built-in LED lines',
    service: 'Ceiling installation, design and repairs'
  },
  '/roofing/roof-installation': {
    kind: 'roofing', serviceIndex: 0, service: 'New roof installation',
    title: 'New Roof Installation in Harare | Roofing Giants',
    description: 'Planning a new roof in Harare? Compare IBR and Chromadek sheets with concrete and Q tiles, and see what to include in a roof installation quote.',
    image: 'roof-tile-installation', alt: 'Roof tiles being laid over a timber framework',
    heading: ['New roof', 'installation', 'in Harare.'],
    intro: 'From the first truss to the last ridge, Roofing Giants supplies and installs roofs for homes, schools and commercial buildings.',
    sections: [
      ['Start with the roof plan', 'A floor plan gives us the size of the building. A roof plan also shows the pitch, ridges, valleys and overhangs. Send both if you have them, especially for a roof with several wings or a courtyard.'],
      ['Sheets or tiles?', 'Ask about IBR profiles and Chromadek finishes if you prefer metal sheeting. For a tiled roof, discuss concrete and Q tiles. The roof structure, pitch and finish all affect which covering suits your project.'],
      ['Compare the same scope', 'Check whether each quote covers the framework, roof covering, ridge caps, flashings and labour. Tell us if you already have trusses or materials on site so we can price the work you still need.']
    ]
  },
  '/roofing/roof-repairs': {
    kind: 'roofing', serviceIndex: 3, service: 'Roof repairs and maintenance',
    title: 'Roof Leak Repairs & Maintenance in Harare | Roofing Giants',
    description: 'Noticed a roof leak, loose tiles or a damp patch? Ask Roofing Giants for a free roof inspection in Harare and discuss repairs or replacement.',
    image: 'roof-detail', alt: 'Metal roof sheets, flashing and adjoining roof sections',
    heading: ['Roof repairs', '& maintenance', 'in Harare.'],
    intro: 'A damp patch after rain can be the first sign of a leak. Roofing Giants assesses existing metal and tiled roofs and discusses repair options with you.',
    sections: [
      ['Where does the water show up?', 'Take a photo of the stain from inside the room and note when it appeared. Water can travel along a rafter before it drips, so the spot indoors may be some distance from the entry point.'],
      ['What to share before a visit', 'Tell us your suburb, the roof material and whether the problem happens during heavy rain or every shower. A wide photo from ground level helps us understand the roof shape.'],
      ['Repair or replace?', 'An isolated fault may need a local repair. If leaks recur across several sections, ask us to compare the cost and scope of repairs with an upgrade or replacement.']
    ]
  },
  '/ceiling/gypsum-ceilings': {
    kind: 'ceiling', serviceIndex: 0, service: 'Gypsum ceiling installation',
    title: 'Gypsum Ceiling Installation in Harare | Ceiling Giants',
    description: 'Plan a flat, recessed or vaulted gypsum ceiling with Ceiling Giants in Harare. See site photos and discuss your room dimensions and lighting layout.',
    image: 'ceiling-led-tray', alt: 'Recessed ceiling with built-in LED lines',
    heading: ['Gypsum', 'ceilings', 'in Harare.'],
    intro: 'Ceiling Giants designs and installs gypsum ceilings for homes and commercial interiors. Start with the shape of the room and the light you want.',
    sections: [
      ['Choose the shape', 'A flat ceiling keeps the lines simple. A recessed tray can frame a dining area or a pendant light. In a pitched room, a vaulted ceiling follows the roofline and draws the eye towards the peak.'],
      ['Plan the lighting early', 'Mark the position of the dining table, kitchen island or seating area on your plan. That helps us discuss where to place downlights, a central fitting or recessed LED lines before the boards go up.'],
      ['Request a room-by-room quote', 'Share the length, width and approximate height of each room, along with a photo or sketch. Tell us which rooms need a plain finish and where you want a feature ceiling.']
    ]
  },
  '/ceiling/suspended-ceilings': {
    kind: 'ceiling', serviceIndex: 2, service: 'Suspended and acoustic ceiling installation',
    title: 'Suspended & Acoustic Ceilings in Harare | Ceiling Giants',
    description: 'Explore suspended grid ceilings and acoustic panels for offices, shops and halls in Harare. See a Ceiling Giants installation and discuss a quote.',
    image: 'ceiling-hall-finished', alt: 'Finished commercial hall with a suspended grid ceiling and lighting',
    heading: ['Suspended', 'ceilings', 'in Harare.'],
    intro: 'Ceiling Giants fits suspended grid ceilings for halls, offices and shops. See how the grid, panels and lights come together in a commercial hall.',
    sections: [
      ['From an open roof to a finished hall', 'The project gallery shows the exposed structure, the team fitting panels and the completed ceiling. Watch the installation film to see how the ceiling changes the space.'],
      ['What about acoustics?', 'A suspended grid supports ceiling panels. If voices echo in a meeting room or hall, ask about acoustic panels and tell us how the room is used. The choice of panel depends on the space and your priorities.'],
      ['Allow for services above the grid', 'Share a floor plan, room height and any existing light, ventilation or access points. We can discuss the panel layout and where access to equipment above the ceiling is needed.']
    ]
  }
};

export function metadata(path) {
  const page = pages[path];
  const url = origin + path;
  const image = origin + '/assets/' + page.image + '.webp';
  const graph = [provider, {
    '@type': 'WebSite', '@id': origin + '/#website', name: business,
    url: origin + '/', publisher: {'@id': provider['@id']}
  }];
  if (page.service) {
    graph.push({
      '@type': 'Service', name: page.service, url, image,
      provider: {'@id':provider['@id']}, areaServed: provider.areaServed,
      description:page.description
    });
    const trail = [['Home','/'], [page.kind === 'roofing' ? 'Roofing Giants' : 'Ceiling Giants','/'+page.kind]];
    if(page.sections) trail.push([page.service,path]);
    graph.push({'@type':'BreadcrumbList',itemListElement:trail.map(([name,route],i)=>({
      '@type':'ListItem',position:i+1,name,item:origin+route
    }))});
  }
  return {
    title: page.title, url,
    tags: {
      description: page.description, 'og:title': page.title, 'og:description': page.description,
      'og:url':url, 'og:image':image, 'og:image:alt':page.alt,
      'twitter:title':page.title, 'twitter:description':page.description, 'twitter:image':image
    },
    schema: JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
  };
}
