(function(){
  var T={
    es:{nav1:"Inicio",nav2:"El estudio",nav3:"Enfoque",nav4:"Laboratorio",eyebrow:"Estudio independiente de tecnología",h1a:"Ideas que",h1b:"toman forma.",
      lead:"Exploramos tecnología, diseñamos experiencias digitales y construimos proyectos con curiosidad, creatividad y visión de futuro.",
      cta1:"Explorar el laboratorio",cta2:"Conocer el estudio",tags:"Creatividad · Tecnología · Innovación",
      s1label:"El estudio",s1h_a:"La curiosidad es el inicio de",s1h_b:"todo.",
      s1p1:"LABOTSIRC STUDIOS es un estudio tecnológico independiente creado para explorar ideas y convertirlas en experiencias, herramientas y productos digitales.",
      s1p2:"Estamos construyendo nuestro camino proyecto a proyecto. Creemos en aprender haciendo, experimentar con responsabilidad y cuidar cada detalle desde la primera idea hasta el resultado final.",
      st1:"Explorar",st2:"Experimentar",st3:"Construir",
      s2label:"Áreas de exploración",s2h_a:"Tecnología sin",s2h_b:"límites creativos.",s2p:"Un espacio para investigar distintas disciplinas, conectar ideas y descubrir nuevas posibilidades.",
      c1t:"Software & web",c1p:"Sitios web, aplicaciones y herramientas digitales creadas para ser útiles, claras y fáciles de usar.",
      c2t:"Inteligencia artificial",c2p:"Exploración de IA, automatización y nuevas formas de resolver tareas y ampliar posibilidades.",
      c3t:"Experiencias digitales",c3p:"Videojuegos, prototipos e interfaces que unen creatividad, tecnología e interacción.",
      s3label:"El laboratorio",s3h_a:"El futuro se construye",s3h_b:"probando.",
      s3p:"Este espacio reunirá los proyectos, prototipos y experimentos de LABOTSIRC STUDIOS. Estamos en una etapa inicial: cada avance será una oportunidad para aprender y mejorar.",
      dev:"En desarrollo",foot:"Construyendo desde cero. Pensando en grande."},
    en:{nav1:"Home",nav2:"The studio",nav3:"Focus",nav4:"Lab",eyebrow:"Independent technology studio",h1a:"Ideas that",h1b:"take shape.",
      lead:"We explore technology, design digital experiences and build projects with curiosity, creativity and a vision for the future.",
      cta1:"Explore the lab",cta2:"Meet the studio",tags:"Creativity · Technology · Innovation",
      s1label:"The studio",s1h_a:"Curiosity is where everything",s1h_b:"begins.",
      s1p1:"LABOTSIRC STUDIOS is an independent tech studio created to explore ideas and turn them into digital experiences, tools and products.",
      s1p2:"We are building our path project by project. We believe in learning by doing, experimenting responsibly and caring for every detail, from the first idea to the final result.",
      st1:"Explore",st2:"Experiment",st3:"Build",
      s2label:"Areas of exploration",s2h_a:"Technology without",s2h_b:"creative limits.",s2p:"A space to research different disciplines, connect ideas and discover new possibilities.",
      c1t:"Software & web",c1p:"Websites, apps and digital tools made to be useful, clear and easy to use.",
      c2t:"Artificial intelligence",c2p:"Exploring AI, automation and new ways to solve tasks and expand possibilities.",
      c3t:"Digital experiences",c3p:"Games, prototypes and interfaces that combine creativity, technology and interaction.",
      s3label:"The lab",s3h_a:"The future is built by",s3h_b:"testing.",
      s3p:"This space will gather the projects, prototypes and experiments of LABOTSIRC STUDIOS. We are at an early stage: every step is a chance to learn and improve.",
      dev:"In development",foot:"Building from scratch. Thinking big."}
  };
  var btn=document.getElementById('lang');
  function set(l){
    document.documentElement.lang=l;
    document.querySelectorAll('[data-i18n]').forEach(function(el){var v=T[l][el.dataset.i18n];if(v)el.textContent=v});
    btn.textContent=l==='es'?'EN':'ES';
    try{localStorage.setItem('ls-lang',l)}catch(e){}
  }
  var saved='es';try{saved=localStorage.getItem('ls-lang')||'es'}catch(e){}
  if(saved==='en')set('en');
  btn.addEventListener('click',function(){set(document.documentElement.lang==='es'?'en':'es')});
  var links=document.getElementById('links');
  document.getElementById('burger').addEventListener('click',function(){links.classList.toggle('open')});
  links.addEventListener('click',function(){links.classList.remove('open')});
})();
