const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card m-2" style={{ width: '18rem' }}>
      <img src={img} className="card-img-top" alt={`Pizza ${name}`} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">Precio: ${price.toLocaleString()}</p>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
        <div className="d-flex justify-content-between">
          <button className="btn btn-outline-info">Ver más</button>
          <button className="btn btn-outline-success">Añadir</button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
