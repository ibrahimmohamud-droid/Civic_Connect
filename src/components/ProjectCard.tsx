import { Building2, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Project, PageKey } from "../types";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ProgressBar } from "./ProgressBar";

export function ProjectCard({ project, onNavigate }: { project: Project; onNavigate: (page: PageKey) => void }) {
  return (
    <motion.article whileHover={{ y: -5 }} className="premium-card overflow-hidden">
      <img src={project.image} alt="" className="h-40 w-full object-cover" />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-950">{project.title}</h3>
            <p className="mt-1 flex items-center gap-2 text-sm text-slate-500"><MapPin className="h-4 w-4" /> {project.county}</p>
          </div>
          <Badge tone="status">{project.status}</Badge>
        </div>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">{project.description}</p>
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-sm font-semibold">
            <span>Progress</span>
            <span className="text-civic-green">{project.progress}%</span>
          </div>
          <ProgressBar value={project.progress} />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Building2 className="h-4 w-4 text-civic-blue" /> {project.budget}</p>
          <Button variant="secondary" onClick={() => onNavigate("project-detail")}>Details</Button>
        </div>
      </div>
    </motion.article>
  );
}
