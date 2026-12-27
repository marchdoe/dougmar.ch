import { css } from '../../../styled-system/css'

const wire = css({ stroke: 'borderStrong' })
const solid = css({ fill: 'borderStrong' })
const bone = css({ fill: 'field' })

export function FigurePhone() {
  return (
    <svg
      viewBox="0 0 360 1424"
      aria-hidden="true"
      className={css({
        position: 'absolute',
        left: '0',
        top: '0',
        width: '100%',
        height: '100%',
        display: { base: 'block', sm: 'none' },
      })}
    >
      <g className={wire} fill="none" strokeWidth="1.5">
        <path d="M268 50V226M88 226V332M308 226V312M196 744V770M108 779V880M225.3 774V800M276 808V840M212.6 803V962M276 970V1000M191.3 966V1096M91 1104V1134M241.3 1100V1136M289 1143V1172M217.4 1140V1258M143 1266V1298M291 1266V1324" />
      </g>
      <g className={solid}>
        <path d="M18 226H314V231H18Z" />
        <path d="M87 231h2v5h-2zM107 231h2v5h-2zM127 231h2v5h-2zM147 231h2v5h-2zM167 231h2v5h-2zM187 231h2v5h-2zM207 231h2v5h-2zM227 231h2v5h-2zM247 231h2v5h-2zM287 231h2v5h-2zM307 231h2v5h-2z" />
        <circle cx="268" cy="228.5" r="6" />
        <path d="M20 740H340V745H20Z" />
        <circle cx="88" cy="350" r="21.7" />
      </g>
      <g className={wire} fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M108 779Q152 770 196 770Q211 770 225.3 774" />
        <path d="M276 808Q250 800 225.3 800Q219 800 212.6 803" />
        <path d="M276 970Q244 962 212.6 962Q202 962 191.3 966" />
        <path d="M91 1104Q141 1096 191.3 1096Q216 1096 241.3 1100" />
        <path d="M289 1143Q265 1136 241.3 1136Q229 1136 217.4 1140" />
        <path d="M143 1266Q180 1258 217.4 1258Q254 1258 291 1266" />
      </g>
      <circle className={bone} cx="308" cy="354" r="46" />
      <circle className={solid} cx="308" cy="315" r="2" />
      <circle className={bone} cx="88" cy="333" r="1.5" />
    </svg>
  )
}

export function FigureTablet() {
  return (
    <svg
      viewBox="0 0 800 1846"
      aria-hidden="true"
      className={css({
        position: 'absolute',
        left: '0',
        top: '0',
        width: '100%',
        height: '100%',
        display: { base: 'none', sm: 'block', xl: 'none' },
      })}
    >
      <g className={wire} fill="none" strokeWidth="2">
        <path d="M566 64V222M80 222V455M674 222V296" />
      </g>
      <g className={solid}>
        <path d="M56 222H682V230H56Z" />
        <path d="M79 230h2v8h-2zM133 230h2v8h-2zM187 230h2v8h-2zM241 230h2v8h-2zM295 230h2v8h-2zM349 230h2v8h-2zM403 230h2v8h-2zM457 230h2v8h-2zM511 230h2v8h-2zM619 230h2v8h-2zM673 230h2v8h-2z" />
        <circle cx="566" cy="226" r="10" />
        <path d="M48 684H752V692H48Z" />
        <circle cx="80" cy="500" r="49" />
      </g>
      <g transform="translate(94 -574.8) scale(1.7)">
        <g className={wire} fill="none" strokeWidth="1.2">
          <path d="M196 744V770M108 779V880M225.3 774V800M276 808V840M212.6 803V962M276 970V1000M191.3 966V1096M91 1104V1134M241.3 1100V1136M289 1143V1172M217.4 1140V1258M143 1266V1298M291 1266V1324" />
        </g>
        <g
          className={wire}
          fill="none"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M108 779Q152 770 196 770Q211 770 225.3 774" />
          <path d="M276 808Q250 800 225.3 800Q219 800 212.6 803" />
          <path d="M276 970Q244 962 212.6 962Q202 962 191.3 966" />
          <path d="M91 1104Q141 1096 191.3 1096Q216 1096 241.3 1100" />
          <path d="M289 1143Q265 1136 241.3 1136Q229 1136 217.4 1140" />
          <path d="M143 1266Q180 1258 217.4 1258Q254 1258 291 1266" />
        </g>
      </g>
      <circle className={bone} cx="674" cy="396" r="104" />
      <circle className={solid} cx="674" cy="304" r="3" />
      <circle className={bone} cx="80" cy="459" r="2.5" />
    </svg>
  )
}

export function FigureDesktop() {
  return (
    <svg
      viewBox="0 0 1440 1700"
      aria-hidden="true"
      className={css({
        position: 'absolute',
        left: '0',
        top: '0',
        width: '100%',
        height: '100%',
        display: { base: 'none', xl: 'block' },
      })}
    >
      <g className={wire} fill="none" strokeWidth="2">
        <path d="M892 60V222M118 222V456M1064 222V288M892 222V640M358 660V704M1070 650V736M1251 752V796M1025 743V956M1251 976V1020M950 963V1180M470 1200V1246M1190 1191V1236M1275 1248V1290M1147.5 1243V1440M1019.5 1452V1496M1275.5 1452V1528" />
      </g>
      <g className={solid}>
        <path d="M108 222H1074V230H108Z" />
        <path d="M117 230h2v9h-2zM203 230h2v9h-2zM289 230h2v9h-2zM375 230h2v9h-2zM461 230h2v9h-2zM547 230h2v9h-2zM633 230h2v9h-2zM719 230h2v9h-2zM805 230h2v9h-2zM977 230h2v9h-2zM1063 230h2v9h-2z" />
        <circle cx="892" cy="226" r="11" />
        <circle cx="118" cy="520" r="69.8" />
      </g>
      <g className={wire} fill="none" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M358 660Q625 640 892 640Q981 640 1070 650" />
        <path d="M1251 752Q1160 736 1070 736Q1047 736 1025 743" />
        <path d="M1251 976Q1138 956 1025 956Q987 956 950 963" />
        <path d="M470 1200Q710 1180 950 1180Q1070 1180 1190 1191" />
        <path d="M1275 1248Q1232 1236 1190 1236Q1168 1236 1147.5 1243" />
        <path d="M1019.5 1452Q1083 1440 1147.5 1440Q1211 1440 1275.5 1452" />
      </g>
      <circle className={bone} cx="1064" cy="430" r="148" />
      <circle className={solid} cx="1064" cy="295" r="3.5" />
      <circle className={bone} cx="118" cy="461" r="3" />
    </svg>
  )
}
