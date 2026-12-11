import GlassIdeGraphic from "./GlassIdeGraphic";
import { BookOpenIcon } from "@/assets/icons/BookOpenIcon";
import { CodeIcon } from "@/assets/icons/CodeIcon";
import { UsersIcon } from "@/assets/icons/UsersIcon";

export default function Authleftimage() {
  return (
    <div className=" hidden relative overflow-hidden lg:flex flex-col justify-between h-screen max-h-screen  top-0 bg-linear-to-b from-primary via-primary-dark to-teal p-6 lg:p-8 text-background font-inter">
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-mono font-bold text-lg leading-none tracking-tighter">&lt;/&gt;</span>
        <span className="font-bold text-xl tracking-tight text-background">DevSpace</span>
      </div>

      <div className="w-full my-6 py-2 space-y-4">
        <div>
          <h1 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-background tracking-wide leading-wider">
            Learn. Build. Share.
          </h1>
          <p className="text-background/80 text-xs sm:text-sm max-w-sm mt-1.5 leading-relaxed">
            DevSpace is a community of developers sharing knowledge, tutorials, and real-world
            solutions.
          </p>
        </div>

        <div className="w-full flex justify-center py-1">
          <GlassIdeGraphic />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2  shrink-0">
        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-sm bg-background/15 backdrop-blur-sm  flex items-center justify-center text-background shrink-0 shadow-xs">
            <BookOpenIcon className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h3 className="font-bold text-xs text-background">Learn</h3>
            <p className="text-[10px] text-background/75 leading-tight">
              Explore in-depth articles and guides.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-sm bg-background/15 backdrop-blur-sm border border-background/20 flex items-center justify-center text-background shrink-0 shadow-xs">
            <CodeIcon className="w-4 h-4 font-mono font-bold" />
          </div>
          <div className="space-y-0.5">
            <h3 className="font-bold text-xs text-background">Build</h3>
            <p className="text-[10px] text-background/75 leading-tight">
              Level up your skills with practical tutorials.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <div className="w-8 h-8 rounded-sm bg-background/15 backdrop-blur-sm border border-background/20 flex items-center justify-center text-background shrink-0 shadow-xs">
            <UsersIcon className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h3 className="font-bold text-xs text-background">Share</h3>
            <p className="text-[10px] text-background/75 leading-tight">
              Share your knowledge with community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
