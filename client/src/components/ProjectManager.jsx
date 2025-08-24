import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProjectManager() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/projects', {
      withCredentials: true,
    }).then(res => setProjects(res.data))
      .catch(err => console.error('Failed to fetch projects', err));
  }, []);

  return (
    <div className="project-manager">
      <h3>Manage Projects</h3>
      <table className="project-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Contractor</th>
            <th>Title</th>
            <th>Consultant</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.contractor_name}</td>
              <td>{p.project_title}</td>
              <td>{p.consultant_name}</td>
              <td>{p.image ? <img src={p.image} alt="" style={{ width: '60px' }} /> : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProjectManager;
