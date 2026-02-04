import { useState } from 'react'
import './App.css'

function Header(){
  return (
    <div className='title'>
      <h1>List Kebutuhan Rumah</h1>
      <p>Daftar Barang Kebutuhan Sehari-hari</p>
    </div>
  )
}

function ItemCard(props){
  return(
    <div className="item-card">
      <p>{props.namaBarang}</p>
      <p>Kategori: {props.kategori}</p>
      <p>Jumlah: {props.jumlah}</p>
      <p>Status: <span className={`status ${props.status.toLowerCase()}`}>{props.status}</span></p>
    </div>
  )
}


function App(){
  const [showForm, setShowForm] = useState(false);
  const [barangList, setBarangList] = useState([
    {namaBarang: "Sabun Cuci Piring", kategori: "Kebersihan", jumlah: "2 botol", status: "Tersedia"},
    {namaBarang: "Beras", kategori: "Makanan", jumlah: "5 kg", status: "Perlu Beli"},
    {namaBarang: "Deterjen", kategori: "Kebersihan", jumlah: "1 pak", status: "Tersedia"},
    {namaBarang: "Minyak Goreng", kategori: "Makanan", jumlah: "2 liter", status: "Perlu Beli"},
    {namaBarang: "Tissue", kategori: "Kebersihan", jumlah: "3 kotak", status: "Tersedia"}
  ]);

  // State untuk form input
  const [formData, setFormData] = useState({
    namaBarang: '',
    kategori: '',
    jumlah: '',
    status: ''
  });

  // Handle perubahan input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi: pastikan semua field terisi
    if (formData.namaBarang && formData.kategori && formData.jumlah && formData.status) {
      // Tambahkan barang baru ke array
      setBarangList([...barangList, formData]);
      
      // Reset form
      setFormData({
        namaBarang: '',
        kategori: '',
        jumlah: '',
        status: ''
      });
      
      // Tutup modal
      setShowForm(false);
    } else {
      alert('Harap isi semua field!');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    // Reset form
    setFormData({
      namaBarang: '',
      kategori: '',
      jumlah: '',
      status: ''
    });
    // Tutup modal
    setShowForm(false);
  };

  return(
    <>
      <Header/>

      <div className="action-bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          + Tambah Barang
        </button>
      </div>

      <div className="card-container">
        {barangList.map((item, index) => (
          <ItemCard 
            key={index}
            namaBarang={item.namaBarang} 
            kategori={item.kategori}
            jumlah={item.jumlah}
            status={item.status}
          />
        ))}
      </div>

      {showForm && (
        <div className="modal">
          <h3>Tambah Barang Baru</h3>
          <form onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="namaBarang" 
              placeholder='Nama Barang'
              value={formData.namaBarang}
              onChange={handleInputChange}
            />
            
            <select 
              name="kategori" 
              value={formData.kategori}
              onChange={handleInputChange}
            >
              <option value="">-- Pilih Kategori --</option>
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
              <option value="Kebersihan">Kebersihan</option>
              <option value="Peralatan Dapur">Peralatan Dapur</option>
              <option value="Peralatan Mandi">Peralatan Mandi</option>
              <option value="Elektronik">Elektronik</option>
              <option value="Lain-lain">Lain-lain</option>
            </select>

            <input 
              type="text" 
              name="jumlah" 
              placeholder='Jumlah (contoh: 2 kg, 3 botol)'
              value={formData.jumlah}
              onChange={handleInputChange}
            />

            <select 
              name="status" 
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="">-- Pilih Status --</option>
              <option value="Tersedia">Tersedia</option>
              <option value="Perlu Beli">Perlu Beli</option>
              <option value="Habis">Habis</option>
            </select>
            
            <button type="submit" className='btn-submit'>
              Simpan
            </button>
          </form>
          <button className='btnCncl' onClick={handleCancel}>
            Batal
          </button>
        </div>
      )}
    </>
  )
}

export default App
