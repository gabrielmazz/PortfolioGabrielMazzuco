import {
  BrainCircuit,
  Box,
  ChartColumn,
  ClipboardList,
  Cuboid,
  Database,
  Gamepad2,
  Image,
  Network,
  Presentation,
  Route,
  Sigma,
  ShieldCheck,
  Terminal,
  UserRound,
  WandSparkles,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { Icon, type IconProps } from "@iconify/react"
import type { ReactNode } from "react"

import javaIcon from "@iconify-icons/devicon-plain/java"
import cIcon from "@iconify-icons/devicon-plain/c"
import springBootIcon from "@iconify-icons/simple-icons/springboot"
import dockerIcon from "@iconify-icons/devicon-plain/docker"
import gitIcon from "@iconify-icons/devicon-plain/git"
import scratchIcon from "@iconify-icons/simple-icons/scratch"
import pythonIcon from "@iconify-icons/devicon-plain/python"
import pygameIcon from "@iconify-icons/devicon-plain/pygame"
import reactNativeIcon from "@iconify-icons/simple-icons/react"
import typescriptIcon from "@iconify-icons/devicon-plain/typescript"
import javascriptIcon from "@iconify-icons/devicon-plain/javascript"
import csharpIcon from "@iconify-icons/devicon-plain/csharp"
import vueIcon from "@iconify-icons/devicon-plain/vuejs"
import viteIcon from "@iconify-icons/simple-icons/vite"
import leafletIcon from "@iconify-icons/simple-icons/leaflet"
import tailwindIcon from "@iconify-icons/simple-icons/tailwindcss"
import openStreetMapIcon from "@iconify-icons/simple-icons/openstreetmap"
import cartoIcon from "@iconify-icons/simple-icons/carto"
import firebaseIcon from "@iconify-icons/simple-icons/firebase"
import numbaIcon from "@iconify-icons/simple-icons/numba"
import visualBasicIcon from "@iconify-icons/simple-icons/visualbasic"
import excelIcon from "@iconify-icons/simple-icons/microsoftexcel"

import { IconBar, IconBarItem } from "./IconBar"

export type TechnologyId =
  | "c"
  | "java"
  | "spring-boot"
  | "api"
  | "firebase"
  | "ai"
  | "survey"
  | "descriptive-statistics"
  | "machine-learning"
  | "person"
  | "vsbasic"
  | "excel"
  | "slides"
  | "data-base"
  | "jogos"
  | "http-client"
  | "docker"
  | "git"
  | "sql"
  | "bpmn"
  | "qa"
  | "automation"
  | "scratch"
  | "python"
  | "numba"
  | "pygame"
  | "tkinter"
  | "computer-graphics"
  | "image-processing"
  | "mathematics"
  | "rendering-3d"
  | "react-native"
  | "typescript"
  | "javascript"
  | "csharp"
  | "shell"
  | "vue"
  | "vite"
  | "leaflet"
  | "tailwind"
  | "osmr"
  | "openstreetmap"
  | "carto"

export interface ProjectTechnology {
  id: TechnologyId
  label: string
}

interface TechnologyIconVisualizerProps {
  technologies: readonly ProjectTechnology[]
  disabled?: boolean
}

const logo = (icon: IconProps["icon"]) => (
  <Icon aria-hidden className="size-[18px]" icon={icon} />
)

const symbol = (IconComponent: LucideIcon) => (
  <IconComponent aria-hidden className="size-[18px] stroke-[1.5]" />
)

const tkinterIcon: IconProps["icon"] = {
  width: 48,
  height: 48,
  body: `
    <path d="M0 0h48v48H0z" fill="none" />
    <path
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      d="M4.5 8.75h23.72v7.78H20.9v11.34h-9.08V16.53H4.5Zm27.78 7.75H43.5L32.12 27.87L43.5 39.25H32.28L20.9 27.87Zm0 0"
    />
  `,
}

const technologyIcons: Record<TechnologyId, ReactNode> = {
  c: logo(cIcon),
  java: logo(javaIcon),
  "spring-boot": logo(springBootIcon),
  api: symbol(Webhook),
  firebase: logo(firebaseIcon),
  ai: symbol(BrainCircuit),
  survey: symbol(ClipboardList),
  "descriptive-statistics": symbol(ChartColumn),
  "machine-learning": symbol(BrainCircuit),
  person: symbol(UserRound),
  vsbasic: logo(visualBasicIcon),
  excel: logo(excelIcon),
  slides: symbol(Presentation),
  "data-base": symbol(Database),
  jogos: symbol(Gamepad2),
  "http-client": symbol(Network),
  docker: logo(dockerIcon),
  git: logo(gitIcon),
  sql: symbol(Database),
  bpmn: symbol(Workflow),
  qa: symbol(ShieldCheck),
  automation: symbol(WandSparkles),
  scratch: logo(scratchIcon),
  python: logo(pythonIcon),
  numba: logo(numbaIcon),
  pygame: logo(pygameIcon),
  tkinter: logo(tkinterIcon),
  "computer-graphics": symbol(Cuboid),
  "image-processing": symbol(Image),
  mathematics: symbol(Sigma),
  "rendering-3d": symbol(Box),
  "react-native": logo(reactNativeIcon),
  typescript: logo(typescriptIcon),
  javascript: logo(javascriptIcon),
  csharp: logo(csharpIcon),
  shell: symbol(Terminal),
  vue: logo(vueIcon),
  vite: logo(viteIcon),
  leaflet: logo(leafletIcon),
  tailwind: logo(tailwindIcon),
  osmr: symbol(Route),
  openstreetmap: logo(openStreetMapIcon),
  carto: logo(cartoIcon),
}

export default function TechnologyIconVisualizer({
  technologies,
  disabled = false,
}: TechnologyIconVisualizerProps) {
  if (technologies.length === 0) return null

  return (
    <div className="technology-icon-visualizer">
      <p className="technology-icon-visualizer__title">Tecnologias</p>
      <IconBar
        aria-label="Tecnologias utilizadas"
        className="technology-icon-visualizer__bar"
      >
        {technologies.map(({ id, label }) => {
          const Icon = technologyIcons[id]

          return (
            <IconBarItem
              className="technology-icon-visualizer__item"
              disabled={disabled}
              icon={Icon}
              key={id}
              label={label}
              value={id}
            />
          )
        })}
      </IconBar>
    </div>
  )
}
