"use client";

import { ChangeEvent } from "react";
import { Plus, Trash2, UploadCloud, Loader2 } from "lucide-react";
import { useResumeEditor } from "@/context/ResumeEditorContext";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "mb-1.5 block text-xs font-semibold text-slate-600";

export function EditTab() {
  const { data, setData, updatePersonal, uploadAndPrefill, uploadLoading } = useResumeEditor();

  const onPhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updatePersonal({ photoUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 pb-16">
      <section className="rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Import existing resume</h3>
            <p className="mt-0.5 text-xs text-slate-500">PDF or DOCX — fields prefilled instantly.</p>
          </div>
          <label
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white ${
              uploadLoading ? "bg-slate-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploadLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
            {uploadLoading ? "Extracting…" : "Upload resume"}
            <input
              type="file"
              accept=".pdf,.docx"
              className="sr-only"
              disabled={uploadLoading}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void uploadAndPrefill(f);
              }}
            />
          </label>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-slate-900">Personal details</h2>
        <p className="mt-1 text-sm text-slate-500">Shown in the header of your resume.</p>
        <div className="mt-4 flex flex-col gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-2">
            <div className="h-24 w-24 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              {data.personal_info?.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.personal_info.photoUrl}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">Photo</div>
              )}
            </div>
            <label className="cursor-pointer text-xs font-semibold text-blue-600 hover:text-blue-700">
              Upload photo
              <input type="file" accept="image/*" className="sr-only" onChange={onPhotoChange} />
            </label>
          </div>
          <div className="grid flex-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Job title / target role</label>
              <input
                className={inputClass}
                value={data.personal_info?.jobTitle ?? ""}
                onChange={(e) => updatePersonal({ jobTitle: e.target.value })}
                placeholder="e.g. Marketing Specialist"
              />
            </div>
            <div>
              <label className={labelClass}>First / full name</label>
              <input
                className={inputClass}
                value={data.personal_info?.name ?? ""}
                onChange={(e) => updatePersonal({ name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input
                className={inputClass}
                type="email"
                value={data.personal_info?.email ?? ""}
                onChange={(e) => updatePersonal({ email: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input
                className={inputClass}
                value={data.personal_info?.phone ?? ""}
                onChange={(e) => updatePersonal({ phone: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass}>Location</label>
              <input
                className={inputClass}
                value={data.personal_info?.address ?? ""}
                onChange={(e) => updatePersonal({ address: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>LinkedIn</label>
              <input
                className={inputClass}
                value={data.personal_info?.links?.[0] ?? ""}
                onChange={(e) => {
                  const links = [...(data.personal_info?.links ?? ["", ""])];
                  links[0] = e.target.value;
                  updatePersonal({ links });
                }}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>GitHub / portfolio</label>
              <input
                className={inputClass}
                value={data.personal_info?.links?.[1] ?? ""}
                onChange={(e) => {
                  const links = [...(data.personal_info?.links ?? ["", ""])];
                  links[1] = e.target.value;
                  updatePersonal({ links });
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-slate-900">Professional summary</h2>
        <textarea
          rows={4}
          className={`${inputClass} mt-3`}
          value={data.summary}
          onChange={(e) => setData({ ...data, summary: e.target.value })}
          placeholder="3–4 lines about your experience and goals…"
        />
      </section>

      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <ListSection
        title="Certifications"
        items={data.certifications}
        onChange={(certifications) => setData({ ...data, certifications })}
        placeholder="AWS Certified Developer"
      />
      <ListSection
        title="Languages"
        items={data.languages ?? []}
        onChange={(languages) => setData({ ...data, languages })}
        placeholder="English (Fluent)"
      />
    </div>
  );
}

function ExperienceSection() {
  const { data, setData } = useResumeEditor();
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Experience</h2>
        <button
          type="button"
          onClick={() =>
            setData({
              ...data,
              experience: [
                ...data.experience,
                { title: "", company: "", duration: "", bullets: [""] },
              ],
            })
          }
          className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
        >
          <Plus className="h-3.5 w-3.5" /> Add role
        </button>
      </div>
      <div className="space-y-4">
        {data.experience.map((exp, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setData({ ...data, experience: data.experience.filter((_, j) => j !== i) })
                }
                className="text-slate-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className={inputClass}
                placeholder="Job title"
                value={exp.title}
                onChange={(e) => {
                  const experience = [...data.experience];
                  experience[i] = { ...exp, title: e.target.value };
                  setData({ ...data, experience });
                }}
              />
              <input
                className={inputClass}
                placeholder="Company"
                value={exp.company}
                onChange={(e) => {
                  const experience = [...data.experience];
                  experience[i] = { ...exp, company: e.target.value };
                  setData({ ...data, experience });
                }}
              />
              <input
                className={inputClass}
                placeholder="Duration"
                value={exp.duration}
                onChange={(e) => {
                  const experience = [...data.experience];
                  experience[i] = { ...exp, duration: e.target.value };
                  setData({ ...data, experience });
                }}
              />
              <input
                className={inputClass}
                placeholder="Location"
                value={exp.location ?? ""}
                onChange={(e) => {
                  const experience = [...data.experience];
                  experience[i] = { ...exp, location: e.target.value };
                  setData({ ...data, experience });
                }}
              />
            </div>
            <div className="mt-3 space-y-2">
              {exp.bullets.map((b, bi) => (
                <input
                  key={bi}
                  className={inputClass}
                  placeholder="Achievement bullet"
                  value={b}
                  onChange={(e) => {
                    const experience = [...data.experience];
                    const bullets = [...exp.bullets];
                    bullets[bi] = e.target.value;
                    experience[i] = { ...exp, bullets };
                    setData({ ...data, experience });
                  }}
                />
              ))}
              <button
                type="button"
                className="text-xs font-semibold text-blue-600"
                onClick={() => {
                  const experience = [...data.experience];
                  experience[i] = { ...exp, bullets: [...exp.bullets, ""] };
                  setData({ ...data, experience });
                }}
              >
                + Add bullet
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  const { data, setData } = useResumeEditor();
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Education</h2>
        <button
          type="button"
          onClick={() =>
            setData({
              ...data,
              education: [...data.education, { degree: "", institution: "", year: "" }],
            })
          }
          className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="space-y-3">
        {data.education.map((edu, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
            <input
              className={inputClass}
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => {
                const education = [...data.education];
                education[i] = { ...edu, degree: e.target.value };
                setData({ ...data, education });
              }}
            />
            <input
              className={inputClass}
              placeholder="Institution"
              value={edu.institution}
              onChange={(e) => {
                const education = [...data.education];
                education[i] = { ...edu, institution: e.target.value };
                setData({ ...data, education });
              }}
            />
            <input
              className={inputClass}
              placeholder="Year"
              value={edu.year}
              onChange={(e) => {
                const education = [...data.education];
                education[i] = { ...edu, year: e.target.value };
                setData({ ...data, education });
              }}
            />
            <input
              className={inputClass}
              placeholder="Grade (optional)"
              value={edu.grade ?? ""}
              onChange={(e) => {
                const education = [...data.education];
                education[i] = { ...edu, grade: e.target.value };
                setData({ ...data, education });
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillsSection() {
  const { data, setData } = useResumeEditor();
  const updateSkills = (key: "technical" | "tools" | "soft", raw: string) => {
    setData({
      ...data,
      skills: {
        ...data.skills,
        [key]: raw.split(",").map((s) => s.trim()).filter(Boolean),
      },
    });
  };
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-slate-900">Skills</h2>
      <div className="space-y-3">
        {(["technical", "tools", "soft"] as const).map((key) => (
          <div key={key}>
            <label className={labelClass}>{key}</label>
            <input
              className={inputClass}
              value={data.skills[key].join(", ")}
              onChange={(e) => updateSkills(key, e.target.value)}
              placeholder="Comma-separated"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { data, setData } = useResumeEditor();
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Projects</h2>
        <button
          type="button"
          onClick={() =>
            setData({
              ...data,
              projects: [...data.projects, { name: "", description: "", technologies: [] }],
            })
          }
          className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="space-y-3">
        {data.projects.map((p, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
            <input
              className={inputClass}
              placeholder="Project name"
              value={p.name}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i] = { ...p, name: e.target.value };
                setData({ ...data, projects });
              }}
            />
            <textarea
              className={inputClass}
              rows={2}
              placeholder="Description"
              value={p.description}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i] = { ...p, description: e.target.value };
                setData({ ...data, projects });
              }}
            />
            <input
              className={inputClass}
              placeholder="Technologies (comma-separated)"
              value={p.technologies.join(", ")}
              onChange={(e) => {
                const projects = [...data.projects];
                projects[i] = {
                  ...p,
                  technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                };
                setData({ ...data, projects });
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function ListSection({
  title,
  items,
  onChange,
  placeholder,
}: {
  title: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <input
            key={i}
            className={inputClass}
            value={item}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...items];
              next[i] = e.target.value;
              onChange(next);
            }}
          />
        ))}
      </div>
    </section>
  );
}
