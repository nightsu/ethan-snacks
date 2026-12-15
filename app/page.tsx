import Image from 'next/image';
import { projects } from './projects';

export default function Home() {
  return projects.map((project, index) => (
    <a key={project.url} className="project" href={project.url} aria-label={`进入作品《${project.title}》`}>
      <div className="cover">
        <Image src={project.cover} alt={project.alt} preload={index === 0} />
      </div>
      <div className="caption">
        <div>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
        </div>
        <span className="visit">进入作品 <span className="arrow" aria-hidden="true">↗</span></span>
      </div>
    </a>
  ));
}
