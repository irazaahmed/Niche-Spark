import { useCallback, useEffect, useState } from 'react';
import type { NewProjectInput, Project } from '../shared/types';
import { getStorage } from '../storage';
import { Brand, ErrorAlert, NewProjectForm } from '../ui/components';
import { setLastProjectId } from '../ui/preferences';
import { useRemoteChange } from '../ui/account';
import { AccountBar } from '../ui/AuthGate';
import { ImportBackup } from './ImportBackup';
import { PageAnalyzerView } from './PageAnalyzerView';
import { ProjectView } from './ProjectView';

function projectIdFromHash(): string | undefined {
  const match = /project=([^&]+)/.exec(location.hash);
  return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}

function isAnalyzerHash(): boolean {
  return location.hash === '#analyzer';
}

export function Dashboard() {
  const storage = getStorage();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | undefined>(projectIdFromHash);
  const [analyzerMode, setAnalyzerMode] = useState(isAnalyzerHash);
  const [error, setError] = useState<unknown>(null);
  const remoteChange = useRemoteChange();

  const load = useCallback(async () => {
    try {
      setProjects(await storage.listProjects());
    } catch (e) {
      setError(e);
      setProjects([]);
    }
  }, [storage]);

  useEffect(() => {
    void load();
    const onHash = () => {
      setSelectedId(projectIdFromHash());
      setAnalyzerMode(isAnalyzerHash());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [load, remoteChange]);

  function select(id: string | undefined) {
    location.hash = id ? `project=${encodeURIComponent(id)}` : '';
    setAnalyzerMode(false);
    setSelectedId(id);
    void setLastProjectId(id);
  }

  function openAnalyzer() {
    location.hash = 'analyzer';
    setAnalyzerMode(true);
  }

  async function create(input: NewProjectInput) {
    const project = await storage.createProject(input);
    await load();
    select(project.id);
  }

  const selected = projects?.find((p) => p.id === selectedId);

  return (
    <div className="layout">
      <aside className="sidebar stack" aria-label="Projects">
        <Brand />
        <AccountBar />
        <nav className="stack">
          <h2 className="sidebar-title">Projects</h2>
          {projects === null && <p className="muted">Loading…</p>}
          {projects?.length === 0 && <p className="muted">No projects yet. Create one below.</p>}
          <ul className="project-list">
            {projects?.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`project-item${!analyzerMode && p.id === selectedId ? ' active' : ''}`}
                  aria-current={!analyzerMode && p.id === selectedId ? 'page' : undefined}
                  onClick={() => select(p.id)}
                >
                  <span className="project-name">{p.name}</span>
                  <span className="muted small">{p.seed}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="stack">
          <h2 className="sidebar-title">Tools</h2>
          <ul className="project-list">
            <li>
              <button
                type="button"
                className={`project-item${analyzerMode ? ' active' : ''}`}
                aria-current={analyzerMode ? 'page' : undefined}
                onClick={openAnalyzer}
              >
                <span className="project-name">Page Analyzer</span>
                <span className="muted small">Headings, paragraphs, meta data</span>
              </button>
            </li>
          </ul>
        </nav>
        <details className="card" open={projects?.length === 0}>
          <summary>New project</summary>
          <div className="new-project">
            <NewProjectForm onCreate={create} />
          </div>
        </details>
        <ImportBackup
          onImported={async (project) => {
            await load();
            select(project.id);
          }}
        />
      </aside>

      <main className="main">
        <ErrorAlert error={error} />
        {analyzerMode ? (
          <PageAnalyzerView />
        ) : selected ? (
          <ProjectView
            // Changes pulled from another device reload the project view.
            key={`${selected.id}:${remoteChange}`}
            project={selected}
            onChanged={load}
            onDeleted={async () => {
              select(undefined);
              await load();
            }}
          />
        ) : (
          projects !== null && (
            <div className="empty-state card">
              <h1>Choose a project</h1>
              <p className="muted">
                {projects.length
                  ? 'Choose a project from the list to see its keywords.'
                  : 'Create your first project from a seed keyword to start researching.'}
              </p>
            </div>
          )
        )}
      </main>
    </div>
  );
}
