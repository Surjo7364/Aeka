import { useEffect, useState } from "react";
import axios from "../services/api";

export default function Home() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios.get("/images").then(res => setImages(res.data));
  }, []);

  return (
    <div className="gallery">
      {images.map(img => (
        <img key={img._id} src={img.url} />
      ))}
    </div>
  );
}
