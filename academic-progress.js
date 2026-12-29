(function(root,factory){
  if(typeof module==='object' && module.exports) module.exports=factory();
  else root.UrbanaAcademic=factory();
})(typeof window==='undefined'?globalThis:window,function(){
  const careers = {
  "cp": {
    "plan": "8558/17",
    "groups": [
      {
        "items": [
          {
            "id": "teo1"
          },
          {
            "id": "fundamentos1"
          },
          {
            "id": "historia-contemp"
          },
          {
            "id": "historia-latinoam"
          },
          {
            "id": "historia-argentina"
          },
          {
            "id": "filosofia-metodos"
          },
          {
            "id": "economia"
          },
          {
            "id": "constitucional"
          }
        ],
        "required": 8
      },
      {
        "items": [
          {
            "id": "teo2"
          },
          {
            "id": "teo-soc"
          },
          {
            "id": "fundamentos2"
          },
          {
            "id": "metodologia1"
          },
          {
            "id": "filosofia"
          }
        ],
        "required": 5
      },
      {
        "items": [
          {
            "id": "teo-pol-contemp"
          },
          {
            "id": "sociologia-politica"
          },
          {
            "id": "metodologia2"
          }
        ],
        "required": 3
      },
      {
        "items": [
          {
            "id": "opinion-publica"
          },
          {
            "id": "sistemas-politicos"
          },
          {
            "id": "relaciones-int"
          },
          {
            "id": "adm-pp"
          },
          {
            "id": "politica-argentina"
          },
          {
            "id": "politica-latinoam"
          }
        ],
        "required": 6
      },
      {
        "items": [
          {
            "id": "ori-sem1",
            "label": "Seminario 1 (a tu elección)"
          },
          {
            "id": "ori-sem2",
            "label": "Seminario 2 (a tu elección)"
          },
          {
            "id": "ori-elec1",
            "label": "Electiva 1 (a tu elección)"
          },
          {
            "id": "ori-elec2",
            "label": "Electiva 2 (a tu elección)"
          },
          {
            "id": "ori-taller",
            "label": "Taller de la orientación"
          }
        ],
        "required": 5
      }
    ],
    "note": "Plan 8558/17. Cuenta 22 materias del tronco común + 2 electivas + 2 seminarios + 1 taller. CBC e idioma se verifican por separado."
  },
  "comu": {
    "plan": "504/23",
    "groups": [
      {
        "items": [
          {
            "id": "cc-teorias-comu",
            "label": "Teorías de la Comunicación"
          },
          {
            "id": "cc-comu-cultura",
            "label": "Comunicación y Cultura"
          },
          {
            "id": "cc-investigacion-comu",
            "label": "La Investigación en Comunicación"
          },
          {
            "id": "cc-semiotica",
            "label": "Semiótica"
          },
          {
            "id": "cc-semiotica-medios",
            "label": "Semiótica de los Medios"
          },
          {
            "id": "cc-historia-medios",
            "label": "Historia de los Medios"
          },
          {
            "id": "cc-corrientes-contemp",
            "label": "Corrientes del Pensamiento Contemporáneo"
          },
          {
            "id": "cc-derecho-comu",
            "label": "Derecho a la Comunicación"
          },
          {
            "id": "cc-politicas-comu",
            "label": "Políticas Públicas de Comunicación"
          }
        ],
        "required": 9
      },
      {
        "items": [
          {
            "id": "cc-escritura",
            "label": "Taller de Escritura"
          },
          {
            "id": "cc-redaccion",
            "label": "Taller de Redacción y Géneros Periodísticos"
          },
          {
            "id": "cc-radio",
            "label": "Taller de Radio"
          },
          {
            "id": "cc-audiovisual",
            "label": "Taller Audiovisual"
          }
        ],
        "required": 4
      },
      {
        "items": [
          {
            "id": "cc-historia-gral",
            "label": "Historia Social General"
          },
          {
            "id": "cc-historia-arg",
            "label": "Historia Social Argentina y Latinoamericana"
          },
          {
            "id": "cc-metodologias",
            "label": "Metodologías y Técnicas de la Investigación Social"
          },
          {
            "id": "cc-antropologia",
            "label": "Antropología y Comunicación"
          },
          {
            "id": "cc-economia-pol",
            "label": "Economía Política"
          }
        ],
        "required": 3
      },
      {
        "items": [
          {
            "id": "cc-cultura-popular",
            "label": "Cultura Popular y Cultura de Masas"
          },
          {
            "id": "cc-cuerpo-imagen",
            "label": "Cuerpo, Imagen y Sentido"
          },
          {
            "id": "cc-tecnica-cultura",
            "label": "Técnica, Cultura y Sociedad"
          }
        ],
        "required": 2
      },
      {
        "items": [
          {
            "id": "cc-pp1",
            "label": "Práctica Preprofesional I"
          },
          {
            "id": "cc-pp2",
            "label": "Práctica Preprofesional II"
          }
        ],
        "required": 2
      },
      {
        "items": [
          {
            "id": "cc-ori-intro1",
            "label": "Materia introductoria 1"
          },
          {
            "id": "cc-ori-intro2",
            "label": "Materia introductoria 2"
          },
          {
            "id": "cc-ori-intro3",
            "label": "Materia introductoria 3"
          },
          {
            "id": "cc-ori-intro4",
            "label": "Materia introductoria 4"
          },
          {
            "id": "cc-ori-aplic1",
            "label": "Materia del recorrido aplicado 1"
          },
          {
            "id": "cc-ori-aplic2",
            "label": "Materia del recorrido aplicado 2"
          },
          {
            "id": "cc-ori-aplic3",
            "label": "Materia del recorrido aplicado 3"
          },
          {
            "id": "cc-ori-espec1",
            "label": "Materia específica 1"
          },
          {
            "id": "cc-ori-espec2",
            "label": "Materia específica 2"
          },
          {
            "id": "cc-ori-espec3",
            "label": "Materia específica 3"
          }
        ],
        "required": 10
      },
      {
        "items": [
          {
            "id": "cc-sem1",
            "label": "Seminario Optativo 1"
          },
          {
            "id": "cc-sem2",
            "label": "Seminario Optativo 2"
          }
        ],
        "required": 2
      },
      {
        "items": [
          {
            "id": "cc-tif",
            "label": "Taller TIF"
          }
        ],
        "required": 1
      }
    ],
    "note": "Plan 504/23. Cuenta 18 materias del ciclo común, 2 prácticas preprofesionales, 10 del ciclo orientado, 2 seminarios y el taller TIF. CBC, idioma y aprobación del trabajo final se verifican por separado."
  },
  "rt": {
    "plan": "74/85",
    "groups": [
      {
        "items": [
          {
            "id": "903",
            "label": "Administración de Empresas"
          },
          {
            "id": "901",
            "label": "Principios de Sociología del Trabajo"
          },
          {
            "id": "927",
            "label": "Estadística Aplicada I"
          },
          {
            "id": "925",
            "label": "Economía Política I"
          },
          {
            "id": "905",
            "label": "Derecho del Trabajo I"
          },
          {
            "id": "908",
            "label": "Historia Social Contemporánea"
          }
        ],
        "required": 6
      },
      {
        "items": [
          {
            "id": "904",
            "label": "Administración de Personal I"
          },
          {
            "id": "928",
            "label": "Estadística Aplicada II"
          },
          {
            "id": "926",
            "label": "Economía Política II"
          },
          {
            "id": "909",
            "label": "Derecho del Trabajo II"
          },
          {
            "id": "910",
            "label": "Administración de Personal II"
          },
          {
            "id": "912",
            "label": "Computación y Sistemas de Información"
          }
        ],
        "required": 6
      },
      {
        "items": [
          {
            "id": "907",
            "label": "Economía del Trabajo"
          },
          {
            "id": "917",
            "label": "Condiciones y MA del Trabajo I"
          },
          {
            "id": "914",
            "label": "Derecho Adm. y Procesal del Trabajo"
          },
          {
            "id": "918",
            "label": "Sociología del Trabajo"
          },
          {
            "id": "920",
            "label": "Metodología de la Inv. y Evaluación"
          }
        ],
        "required": 5
      },
      {
        "items": [
          {
            "id": "911",
            "label": "Administración de Personal III"
          },
          {
            "id": "915",
            "label": "Estructura Económica y Social Arg."
          },
          {
            "id": "916",
            "label": "Relaciones del Trabajo"
          },
          {
            "id": "913",
            "label": "Psicología del Trabajo"
          },
          {
            "id": "919",
            "label": "Teoría y Comp. Organizacional"
          },
          {
            "id": "922",
            "label": "Historia del Mov. Obrero"
          },
          {
            "id": "921",
            "label": "Derecho de la Seguridad Social"
          },
          {
            "id": "rt-opt1",
            "label": "Optativa I"
          },
          {
            "id": "rt-opt2",
            "label": "Optativa II"
          }
        ],
        "required": 9
      }
    ],
    "note": "Plan 74/85. Cuenta 24 obligatorias + 2 optativas. CBC e idioma se verifican por separado; las especialidades del título intermedio tienen su propio cálculo."
  }
};
  function summary(career, selected) {
    const config=careers[career];
    const values=new Set(Array.isArray(selected)?selected.map(String):[]);
    const idsAprobadas=[];
    let aprobadasCount=0, total=0;
    config.groups.forEach(group=>{
      const marked=group.items.filter(item=>values.has(item.id));
      marked.forEach(item=>idsAprobadas.push(item.id));
      aprobadasCount+=Math.min(marked.length,group.required);
      total+=group.required;
    });
    return {aprobadasCount,total,idsAprobadas,extra:idsAprobadas.length-aprobadasCount,
      remaining:total-aprobadasCount,percent:Math.round(aprobadasCount/total*100)};
  }
  function fromStored(career,data){
    let value;
    try {value=JSON.parse(data[career==='rt'?'rtCalcState':career==='cp'?'hdr_cp_approved':'hdr_comu_approved'] || 'null');}catch(_){value=null;}
    const selected=career==='rt'
      ? Object.entries(value && typeof value==='object'?value:{}).filter(([,v])=>v===true).map(([key])=>key)
      : Array.isArray(value)?value:[];
    return summary(career,selected);
  }
  function label(career,id){
    for(const group of careers[career].groups){const item=group.items.find(item=>item.id===id);if(item)return item.label || id;}
    return id;
  }
  return {careers,summary,fromStored,label};
});
