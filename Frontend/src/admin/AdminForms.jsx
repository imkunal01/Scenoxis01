import React, { useEffect, useState } from 'react'
import './Admin.css'

const AdminForms = () => {
  const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
  const token = typeof window !== 'undefined' ? localStorage.getItem('admin_token') : null

  const [activeView, setActiveView] = useState('forms')

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  const [projectItems, setProjectItems] = useState([])
  const [projectLoading, setProjectLoading] = useState(true)
  const [projectError, setProjectError] = useState('')
  const [projectSubmitting, setProjectSubmitting] = useState(false)

  const [imageUploading, setImageUploading] = useState(false)
  const [imageUploadError, setImageUploadError] = useState('')
  const [imageUploadSuccess, setImageUploadSuccess] = useState('')

  const [projectForm, setProjectForm] = useState({
    id: null,
    title: '',
    category: 'web',
    description: '',
    tags: '',
    year: '',
    image: '',
    embedSrc: '',
    externalUrl: '',
  })

  const fetchItems = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${backendBaseUrl}/admin/forms`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        setItems(data.data || [])
      } else {
        setError('Failed to load forms')
      }
    } catch {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  const fetchProjects = async () => {
    setProjectLoading(true)
    setProjectError('')
    try {
      const res = await fetch(`${backendBaseUrl}/admin/portfolio`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        setProjectItems(data.data || [])
      } else {
        setProjectError('Failed to load projects')
      }
    } catch {
      setProjectError('Network error')
    } finally {
      setProjectLoading(false)
    }
  }

  useEffect(() => {
    if (!token) {
      window.location.assign('/admin')
      return
    }
    fetchItems()
    fetchProjects()
  }, [])

  const viewItem = async (id) => {
    try {
      const res = await fetch(`${backendBaseUrl}/admin/forms/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        setSelected(data.data)
      }
    } catch {}
  }

  const deleteItem = async (id) => {
    if (!confirm('Delete this submission?')) return
    try {
      const res = await fetch(`${backendBaseUrl}/admin/forms/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        setItems((prev) => prev.filter((item) => item._id !== id))
        if (selected?._id === id) setSelected(null)
      }
    } catch {}
  }

  const resetProjectForm = () => {
    setImageUploadError('')
    setImageUploadSuccess('')
    setProjectForm({
      id: null,
      title: '',
      category: 'web',
      description: '',
      tags: '',
      year: '',
      image: '',
      embedSrc: '',
      externalUrl: '',
    })
  }

  const startEditProject = (project) => {
    setImageUploadError('')
    setImageUploadSuccess('')
    setProjectForm({
      id: project._id,
      title: project.title || '',
      category: project.category || 'web',
      description: project.description || '',
      tags: Array.isArray(project.tags) ? project.tags.join(', ') : '',
      year: project.year || '',
      image: project.image || '',
      embedSrc: project.embedSrc || '',
      externalUrl: project.externalUrl || '',
    })
  }

  const saveProject = async (e) => {
    e.preventDefault()
    setProjectSubmitting(true)
    setProjectError('')

    const isEdit = Boolean(projectForm.id)
    const endpoint = isEdit
      ? `${backendBaseUrl}/admin/portfolio/${projectForm.id}`
      : `${backendBaseUrl}/admin/portfolio`

    try {
      const res = await fetch(endpoint, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: projectForm.title,
          category: projectForm.category,
          description: projectForm.description,
          tags: projectForm.tags,
          year: projectForm.year,
          image: projectForm.image,
          embedSrc: projectForm.embedSrc,
          externalUrl: projectForm.externalUrl,
        }),
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        resetProjectForm()
        fetchProjects()
      } else {
        setProjectError(data?.error || 'Failed to save project')
      }
    } catch {
      setProjectError('Network error')
    } finally {
      setProjectSubmitting(false)
    }
  }

  const uploadProjectImage = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageUploading(true)
    setImageUploadError('')
    setImageUploadSuccess('')

    const formData = new FormData()
    formData.append('image', file)

    try {
      const res = await fetch(`${backendBaseUrl}/admin/portfolio/upload-image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await res.json()
      if (res.ok && data?.success && data?.data?.url) {
        setProjectForm((prev) => ({ ...prev, image: data.data.url }))
        setImageUploadSuccess('Image uploaded to Cloudinary successfully')
      } else {
        setImageUploadError(data?.error || 'Image upload failed')
      }
    } catch {
      setImageUploadError('Network error during image upload')
    } finally {
      setImageUploading(false)
      e.target.value = ''
    }
  }

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return
    setProjectError('')
    try {
      const res = await fetch(`${backendBaseUrl}/admin/portfolio/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok && data?.success) {
        setProjectItems((prev) => prev.filter((item) => item._id !== id))
        if (projectForm.id === id) resetProjectForm()
      } else {
        setProjectError('Failed to delete project')
      }
    } catch {
      setProjectError('Network error')
    }
  }

  const logout = () => {
    localStorage.removeItem('admin_token')
    window.location.assign('/admin')
  }

  const renderTableSkeleton = (columns, rows = 4) => (
    <div className="admin-table-wrap">
      <table className="admin-table admin-table--loading">
        <thead>
          <tr>
            {columns.map((column) => <th key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column) => (
                <td key={`${rowIndex}-${column}`} data-label={column}>
                  <span className="admin-skeleton" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="admin-layout">
      <div className="admin-shell">
        <div className="admin-topbar">
          <div>
            <h1 className="admin-title">Scenox Admin Panel</h1>
            <p className="admin-subtitle">Manage client forms and portfolio content from one place.</p>
          </div>
          <button onClick={logout} className="admin-btn admin-btn--primary">Logout</button>
        </div>

        <div className="admin-tabs">
          <button
            onClick={() => setActiveView('forms')}
            className={`admin-tab ${activeView === 'forms' ? 'admin-tab--active' : ''}`}
          >
            Contact Submissions
          </button>
          <button
            onClick={() => setActiveView('portfolio')}
            className={`admin-tab ${activeView === 'portfolio' ? 'admin-tab--active' : ''}`}
          >
            Portfolio Projects
          </button>
        </div>

        {activeView === 'forms' ? (
          <>
            {error ? <div className="admin-message admin-message--error">{error}</div> : null}

            <div className="admin-grid">
              <div className="admin-card">
                <h3 className="admin-card-title">Contact Submissions</h3>
                {loading ? renderTableSkeleton(['Name', 'Email', 'Service', 'Actions']) : null}
                {!loading && items.length === 0 ? (
                  <div className="admin-empty-state">
                    <div className="admin-empty-state__icon">📭</div>
                    <div className="admin-empty-state__title">No submissions yet</div>
                    <div className="admin-empty-state__text">Incoming contact leads will appear here.</div>
                  </div>
                ) : null}
                {!loading && items.length > 0 ? (
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Service</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map((item) => (
                          <tr key={item._id}>
                            <td data-label="Name">{item.name}</td>
                            <td data-label="Email">{item.email}</td>
                            <td data-label="Service">{item.service || '-'}</td>
                            <td data-label="Actions">
                              <div className="admin-actions">
                                <button onClick={() => viewItem(item._id)} className="admin-btn admin-btn--soft">View</button>
                                <button onClick={() => deleteItem(item._id)} className="admin-btn admin-btn--danger">Delete</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </div>

              <div className="admin-card">
                <h3 className="admin-card-title">Submission Details</h3>
                {selected ? (
                  <div className="admin-details">
                    <div><strong>Name:</strong> {selected.name}</div>
                    <div><strong>Email:</strong> {selected.email}</div>
                    <div><strong>Company:</strong> {selected.company || '-'}</div>
                    <div><strong>Service:</strong> {selected.service || '-'}</div>
                    <div className="admin-note-box">{selected.message}</div>
                  </div>
                ) : (
                  <div className="admin-empty-state admin-empty-state--compact">
                    <div className="admin-empty-state__icon">🧾</div>
                    <div className="admin-empty-state__title">No submission selected</div>
                    <div className="admin-empty-state__text">Click “View” on a lead to inspect full details.</div>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="admin-grid">
            <div className="admin-card">
              <h3 className="admin-card-title">{projectForm.id ? 'Edit Portfolio Project' : 'Add Portfolio Project'}</h3>
              <form onSubmit={saveProject} className="admin-form">
                <input
                  required
                  placeholder="Title"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, title: e.target.value }))}
                  className="admin-input"
                />
                <select
                  value={projectForm.category}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="admin-input"
                >
                  <option value="web">Web</option>
                  <option value="design">Design</option>
                  <option value="video">Video</option>
                </select>
                <textarea
                  required
                  placeholder="Description"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, description: e.target.value }))}
                  className="admin-input admin-textarea"
                />
                <input
                  placeholder="Tags (comma separated)"
                  value={projectForm.tags}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, tags: e.target.value }))}
                  className="admin-input"
                />
                <input
                  placeholder="Year"
                  value={projectForm.year}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, year: e.target.value }))}
                  className="admin-input"
                />
                <input
                  placeholder="Image URL (for web projects)"
                  value={projectForm.image}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, image: e.target.value }))}
                  className="admin-input"
                />

                <div className="admin-upload-wrap">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadProjectImage}
                    disabled={imageUploading}
                    className="admin-file-input"
                  />
                  {imageUploading ? <div className="admin-inline-note">Uploading image to Cloudinary...</div> : null}
                  {imageUploadError ? <div className="admin-inline-note admin-inline-note--error">{imageUploadError}</div> : null}
                  {imageUploadSuccess ? <div className="admin-inline-note admin-inline-note--success">{imageUploadSuccess}</div> : null}
                </div>

                <input
                  placeholder="Embed URL (for design/video)"
                  value={projectForm.embedSrc}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, embedSrc: e.target.value }))}
                  className="admin-input"
                />
                <input
                  placeholder="External URL"
                  value={projectForm.externalUrl}
                  onChange={(e) => setProjectForm((prev) => ({ ...prev, externalUrl: e.target.value }))}
                  className="admin-input"
                />

                {projectError ? <div className="admin-message admin-message--error">{projectError}</div> : null}

                <div className="admin-actions">
                  <button type="submit" disabled={projectSubmitting} className="admin-btn admin-btn--primary">
                    {projectSubmitting ? 'Saving...' : (projectForm.id ? 'Update Project' : 'Create Project')}
                  </button>
                  {projectForm.id ? (
                    <button type="button" onClick={resetProjectForm} className="admin-btn admin-btn--soft">
                      Cancel Edit
                    </button>
                  ) : null}
                </div>
              </form>
            </div>

            <div className="admin-card">
              <h3 className="admin-card-title">Existing Projects</h3>
              {projectLoading ? renderTableSkeleton(['Title', 'Category', 'Year', 'Actions']) : null}
              {!projectLoading && projectItems.length === 0 ? (
                <div className="admin-empty-state">
                  <div className="admin-empty-state__icon">🗂️</div>
                  <div className="admin-empty-state__title">No portfolio projects</div>
                  <div className="admin-empty-state__text">Create your first project using the form on the left.</div>
                </div>
              ) : null}

              {!projectLoading && projectItems.length > 0 ? (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Year</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectItems.map((project) => (
                        <tr key={project._id}>
                          <td data-label="Title">{project.title}</td>
                          <td data-label="Category">{project.category}</td>
                          <td data-label="Year">{project.year || '-'}</td>
                          <td data-label="Actions">
                            <div className="admin-actions">
                              <button onClick={() => startEditProject(project)} className="admin-btn admin-btn--soft">Edit</button>
                              <button onClick={() => deleteProject(project._id)} className="admin-btn admin-btn--danger">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminForms
