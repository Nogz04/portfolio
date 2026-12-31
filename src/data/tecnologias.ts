import {
  siCloudflarepages, siCss, siDjango, siFlask, siHtml5, siJavascript, siJsonwebtokens, siJupyter, siMysql,
  siOpenjdk, siPandas, siPytest, siPython, siReact, siScikitlearn, siSpringboot, siTailwindcss, siTypescript,
} from 'simple-icons';
import { ICONES } from '@/data/icones';

export interface Tecnologia {
  svg: string;       // conteúdo do SVG, em viewBox 24x24
  cor: string;       // legível nos temas claro e escuro
  traco?: boolean;   // ícone de contorno, para conceitos sem logo
}

const marca = (icone: { path: string }, cor: string): Tecnologia => ({ svg: `<path d="${icone.path}"/>`, cor });

// A chave é o nome usado em "stack" nos projetos e nas landing pages. Sem cadastro, aparece só o nome.
export const TECNOLOGIAS: Record<string, Tecnologia> = {
  'Java': marca(siOpenjdk, '#e8731a'),
  'Spring Boot': marca(siSpringboot, '#4d9d2a'),
  'MySQL': marca(siMysql, '#3d87b8'),
  'JWT': marca(siJsonwebtokens, '#d63384'),
  'Python': marca(siPython, '#2f7fd8'),
  'Django REST Framework': marca(siDjango, '#16875a'),
  'pytest': marca(siPytest, '#0a9edc'),
  'scikit-learn': marca(siScikitlearn, '#f7931e'),
  'Pandas': marca(siPandas, '#e70488'),
  'Flask': marca(siFlask, '#2f9db6'),
  'Jupyter': marca(siJupyter, '#f37626'),
  'React': marca(siReact, '#149eca'),
  'Tailwind': marca(siTailwindcss, '#06a3c4'),
  'Tailwind CSS': marca(siTailwindcss, '#06a3c4'),
  'TypeScript': marca(siTypescript, '#3178c6'),
  'HTML': marca(siHtml5, '#e34f26'),
  'CSS': marca(siCss, '#8a5cd6'),
  'JavaScript': marca(siJavascript, '#d9a800'),
  'Cloudflare Pages': marca(siCloudflarepages, '#f38020'),
  'Clean Architecture': { svg: ICONES['Clean'].d, cor: '#8b5cf6', traco: true },
};
