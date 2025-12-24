import axios from "../services/api";

export default function UploadForm() {
  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    await axios.post("/images/upload", formData, {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    alert("Image uploaded");
  };

  return (
    <form onSubmit={handleUpload}>
      <input type="file" name="image" />
      <button>Upload</button>
    </form>
  );
}

