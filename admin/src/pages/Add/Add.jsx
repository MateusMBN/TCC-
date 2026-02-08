import React, { useEffect, useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets.js'

const Add = () => {

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Pizza Salgada"
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();

    try {
      if (!image) {
        throw new Error("Imagem não selecionada");
      }

      const newProduct = {
        id: Date.now(),
        name: data.name,
        description: data.description,
        price: Number(data.price),
        category: data.category,
        image: URL.createObjectURL(image)
      };

      const storedProducts =
        JSON.parse(localStorage.getItem("products")) || [];

      storedProducts.push(newProduct);
      localStorage.setItem("products", JSON.stringify(storedProducts));

      setData({
        name: "",
        description: "",
        price: "",
        category: "Pizza Salgada"
      });

      setImage(null);
      setMessage({ text: "Produto adicionado com sucesso!", type: "success" });

    } catch (error) {
      setMessage({ text: "Erro ao adicionar produto", type: "error" });
    }

    setTimeout(() => {
      setMessage({ text: "", type: "" });
    }, 3000);
  };

  return (
    <div className='add'>

      {message.text && (
        <div className={`alert ${message.type}`}>
          {message.text}
        </div>
      )}

      <form className="flex-col" onSubmit={onSubmitHandler}>

        <div className="add-img-upload flex-col">
          <p>Upload Imagem</p>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload2}
              alt=""
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>

        <div className="add-product-name flex-col">
          <p>Nome do Produto</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            name="name"
            type="text"
            placeholder="Nome do Produto"
            required
          />
        </div>

        <div className="add-product-description flex-col">
          <p>Descrição</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="6"
            placeholder="Descrição do Produto"
            required
          />
        </div>

        <div className="add-category-price">
          <div className="add-product-category flex-col">
            <p>Categoria</p>
            <select
              onChange={onChangeHandler}
              value={data.category}
              name="category"
              required
            >
              <option value="Pizza Salgada">Pizza Salgada</option>
              <option value="Promoção">Promoção</option>
              <option value="Bebida">Bebida</option>
              <option value="Pizza Doce">Pizza Doce</option>
            </select>
          </div>

          <div className="add-product-price flex-col">
            <p>Preço do produto</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              name="price"
              type="number"
              placeholder="R$"
              required
            />
          </div>
        </div>

        <button type="submit" className="add-btn">
          Adicionar
        </button>
      </form>
    </div>
  );
};

export default Add;
