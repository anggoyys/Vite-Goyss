import { useState } from 'react'
import { NavLink, useLoaderData, useRouteLoaderData, useRevalidator, useNavigate } from 'react-router'
import http from '../../utils/http'

const Home = () => {
  const {currentUser} = useRouteLoaderData('root-user')
  const data = useLoaderData()

  const navigate = useNavigate()
  const revalidator = useRevalidator()

  const [notice, setNotice] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const removeData = async (fakultas) => {
    const confirmed = window.confirm(`Hapus fakultas "${fakultas.nama}"?`)

    if (!confirmed) {
      return
    }

    setNotice(null)
    setDeletingId(fakultas._id)

    try {
      const response = await http.delete(`/fakultas/${fakultas._id}`)

      setNotice({
        type: 'success',
        text: response.data?.meta?.message || 'Fakultas berhasil dihapus.',
      })

      await revalidator.revalidate()
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem('paw2-auth')
        localStorage.removeItem('paw2-user')
        await navigate('/', { replace: true })
      }
      setNotice({
        type: 'error',
        text: error.response?.data?.meta?.message || 'Gagal menghapus fakultas.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  const fakultasList = Array.isArray(data) ? data : []

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Welcome, {currentUser.name}</h1>

      {notice && (
        <div
          className={`alert ${notice.type === 'success' ? 'alert-success' : 'alert-error'} mb-4`}
          role={notice.type === 'error' ? 'alert' : 'status'}
        >
          <span>{notice.text}</span>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Nama Fakultas</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {fakultasList.length > 0 ? (
              fakultasList.map((fakultas) => (
                <tr key={fakultas._id}>
                  <td>{fakultas.nama}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-error btn-sm"
                      disabled={deletingId !== null}
                      onClick={() => removeData(fakultas)}
                    >
                      {deletingId === fakultas._id ? 'Menghapus...' : 'Hapus'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="text-center">
                  Belum ada data fakultas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <NavLink to="/about" className="btn btn-primary">
        GO TO ABOUT PAGE
      </NavLink>
    </main>
  )
}

export default Home
