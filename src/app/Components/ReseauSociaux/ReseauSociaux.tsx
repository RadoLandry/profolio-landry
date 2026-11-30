import React from 'react';
import GitLabIcone from './icones/GitLabIcone';
import GitHubIcone from './icones/GitHubIcone';
import LinkidinIcone from './icones/LinkidinIcone';

function ReseauSociaux() {
  const linkClass = 'block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300';
  return (
    <div className='flex justify-center gap-5 my-10'>
      <a className={linkClass} href="https://www.linkedin.com/in/rado-lalaina-landry-sandrio-randrianandrasana-719732230/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (s'ouvre dans un nouvel onglet)"><LinkidinIcone/></a>
      <a className={linkClass} href="https://github.com/RadoLandry" target="_blank" rel="noopener noreferrer" aria-label="GitHub (s'ouvre dans un nouvel onglet)"><GitHubIcone/></a>
      <a className={linkClass} href="https://gitlab.com/" target="_blank" rel="noopener noreferrer" aria-label="GitLab (s'ouvre dans un nouvel onglet)"><GitLabIcone/></a>
    </div>
  )
}

export default ReseauSociaux