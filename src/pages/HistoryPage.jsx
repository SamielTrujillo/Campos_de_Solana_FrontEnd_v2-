import { formatPrice } from "../utils/formatPrice";

import "../styles/pages/historyPage.css";

// Página de historial y seguimiento de pedidos.
// Permite revisar compras realizadas y simular el avance del estado del pedido.
export default function HistoryPage({
  orders = [],
  onUpdateOrderStatus,
  ORDER_STATUS,
}) {
  // Define el texto y color visual de cada estado del pedido.
  const getStatusClass = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING:
        return "history-status history-status--pending";

      case ORDER_STATUS.CONFIRMED:
        return "history-status history-status--confirmed";

      case ORDER_STATUS.PREPARING:
        return "history-status history-status--preparing";

      case ORDER_STATUS.SHIPPING:
        return "history-status history-status--shipping";

      case ORDER_STATUS.DELIVERED:
        return "history-status history-status--delivered";

      case ORDER_STATUS.CANCELLED:
        return "history-status history-status--cancelled";

      default:
        return "history-status";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING:
        return "Pendiente";

      case ORDER_STATUS.CONFIRMED:
        return "Confirmado";

      case ORDER_STATUS.PREPARING:
        return "En preparación";

      case ORDER_STATUS.SHIPPING:
        return "En camino";

      case ORDER_STATUS.DELIVERED:
        return "Entregado";

      case ORDER_STATUS.CANCELLED:
        return "Cancelado";

      default:
        return status;
    }
  };

  // Flujo usado para pintar el avance visual del pedido.
  const statusSteps = [
    ORDER_STATUS.PENDING,
    ORDER_STATUS.CONFIRMED,
    ORDER_STATUS.PREPARING,
    ORDER_STATUS.SHIPPING,
    ORDER_STATUS.DELIVERED,
  ];

  const getStatusIndex = (status) => {
    return statusSteps.indexOf(status);
  };

  // Muestra las fechas en formato legible para el usuario.
  const formatDate = (date) => {
    if (!date) return "No definido";

    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Botones disponibles según el estado actual del pedido.
  const renderActions = (order) => {
    switch (order.status) {
      case ORDER_STATUS.PENDING:
        return (
          <>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                onUpdateOrderStatus(order.id, ORDER_STATUS.CONFIRMED)
              }
            >
              Confirmar pedido
            </button>

            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                onUpdateOrderStatus(order.id, ORDER_STATUS.CANCELLED)
              }
            >
              Cancelar pedido
            </button>
          </>
        );

      case ORDER_STATUS.CONFIRMED:
        return (
          <>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                onUpdateOrderStatus(order.id, ORDER_STATUS.PREPARING)
              }
            >
              Preparar pedido
            </button>

            <button
              type="button"
              className="btn-danger"
              onClick={() =>
                onUpdateOrderStatus(order.id, ORDER_STATUS.CANCELLED)
              }
            >
              Cancelar pedido
            </button>
          </>
        );

      case ORDER_STATUS.PREPARING:
        return (
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              onUpdateOrderStatus(order.id, ORDER_STATUS.SHIPPING)
            }
          >
            Enviar pedido
          </button>
        );

      case ORDER_STATUS.SHIPPING:
        return (
          <button
            type="button"
            className="btn-primary"
            onClick={() =>
              onUpdateOrderStatus(order.id, ORDER_STATUS.DELIVERED)
            }
          >
            Marcar como entregado
          </button>
        );

      default:
        return null;
    }
  };

  return (
    <div className="page-enter history-page">
      <header className="history-header">
        <div className="history-header__eyebrow">
          Seguimiento de compras
        </div>

        <h1 className="history-header__title">
          Historial de Pedidos
        </h1>

        <p className="history-header__description">
          Consulta tus compras realizadas, revisa productos y realiza seguimiento
          del estado actual de cada pedido.
        </p>
      </header>

      {orders.length === 0 ? (
        <div className="card history-empty">
          <div className="history-empty__icon">📦</div>

          <h2 className="history-empty__title">
            No tienes pedidos todavía
          </h2>

          <p className="history-empty__text">
            Cuando confirmes una compra aparecerá aquí.
          </p>
        </div>
      ) : (
        <section className="history-orders">
          {orders.map((order) => {
            const statusIndex = getStatusIndex(order.status);
            const isCancelled = order.status === ORDER_STATUS.CANCELLED;
            const delivery = order.delivery || {};

            return (
              <article
                key={order.id}
                className={`card history-order ${
                  isCancelled ? "history-order--cancelled" : ""
                }`}
              >
                <div className="history-order__top">
                  <div>
                    <p className="history-order__code">
                      Pedido #{order.id}
                    </p>

                    <h2 className="history-order__client">
                      {order.userName}
                    </h2>

                    <p className="history-order__meta">
                      Pedido realizado: {formatDate(order.date)} ·{" "}
                      {order.items.length} producto(s)
                    </p>
                  </div>

                  <span className={getStatusClass(order.status)}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                {order.delivery && (
                  <div className="history-delivery">
                    <InfoItem
                      label="Fecha de entrega"
                      value={formatDate(delivery.deliveryDate)}
                    />

                    <InfoItem
                      label="Departamento"
                      value={delivery.department}
                    />

                    <InfoItem
                      label="Dirección"
                      value={delivery.address}
                    />

                    <InfoItem
                      label="Teléfono"
                      value={delivery.contactPhone || "No definido"}
                    />

                    {delivery.reference && (
                      <InfoItem
                        label="Referencia"
                        value={delivery.reference}
                      />
                    )}
                  </div>
                )}

                <div className="history-products">
                  {order.items.map((item) => {
                    const itemSubtotal = item.price * item.qty;

                    return (
                      <div
                        key={`${order.id}-${item.id}`}
                        className="history-product"
                      >
                        <span>
                          {item.name}{" "}
                          <span className="history-product__qty">
                            x{item.qty}
                          </span>
                        </span>

                        <span className="history-product__price">
                          Bs {formatPrice(itemSubtotal)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="history-order__total">
                  <span>Total pagado</span>

                  <strong>
                    Bs {formatPrice(order.total)}
                  </strong>
                </div>

                {!isCancelled && (
                  <div className="history-progress">
                    {statusSteps.map((step, index) => {
                      const isActive = index <= statusIndex;

                      return (
                        <div
                          key={step}
                          title={step}
                          className={`history-progress__step ${
                            isActive ? "history-progress__step--active" : ""
                          }`}
                        />
                      );
                    })}
                  </div>
                )}

                <div className="history-actions">
                  {renderActions(order)}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

// Dato breve del pedido mostrado dentro del bloque de entrega.
function InfoItem({ label, value }) {
  return (
    <div className="history-info-item">
      <p className="history-info-item__label">
        {label}
      </p>

      <p className="history-info-item__value">
        {value || "No definido"}
      </p>
    </div>
  );
}