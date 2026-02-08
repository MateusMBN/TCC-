import { useEffect, useState } from "react";

const Orders = () => {

  // Por enquanto vazio (simula nenhum pedido)
  const [orders, setOrders] = useState([]);

  // Depois isso vira chamada de backend
  useEffect(() => {
    // const data = orderService.getAll()
    // setOrders(data)
  }, []);

  const hasOrders = orders.length > 0;

  return (
    <div className="list">

      {/* TÍTULO DINÂMICO */}
      <h2>
        {hasOrders ? "Pedidos Recebidos" : "Nenhum pedido ainda"}
      </h2>

      {/* SUBTÍTULO DINÂMICO */}
      {!hasOrders && (
        <p>
          Quando um cliente finalizar um pedido, ele aparecerá aqui automaticamente.
        </p>
      )}

      {/* ESTRUTURA QUE SÓ APARECE QUANDO TIVER PEDIDO */}
      {hasOrders && (
        <>
          <table className="product-table">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {/* depois entra o map aqui */}
            </tbody>
          </table>
        </>
      )}

    </div>
  );
};

export default Orders;