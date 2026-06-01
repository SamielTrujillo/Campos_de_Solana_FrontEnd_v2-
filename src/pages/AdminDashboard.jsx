import { useState } from "react";

import { formatPrice } from "../utils/formatPrice";

import "../styles/pages/adminDashboard.css";

// Panel administrativo principal del sistema.
export default function AdminDashboard({
  wines = [],
  setWines,
  users = [],
  orders = [],
  showToast,
}) {
  const [tab, setTab] = useState("overview");
  const [showWineForm, setShowWineForm] = useState(false);
  const [editWine, setEditWine] = useState(null);

  const [formWine, setFormWine] = useState({
    name: "",
    year: "",
    category: "Tinto",
    region: "",
    price: "",
    stock: "",
    description: "",
    image: "",
    tags: "",
  });

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const tabs = [
    { key: "overview", label: "Resumen" },
    { key: "wines", label: "Vinos" },
    { key: "orders", label: "Pedidos" },
    { key: "users", label: "Usuarios" },
  ];

  const openNew = () => {
    setEditWine(null);

    setFormWine({
      name: "",
      year: new Date().getFullYear(),
      category: "Tinto",
      region: "",
      price: "",
      stock: 50,
      description: "",
      image: "",
      tags: "",
    });

    setShowWineForm(true);
  };

  const openEdit = (wine) => {
    setEditWine(wine);

    setFormWine({
      ...wine,
      tags: Array.isArray(wine.tags) ? wine.tags.join(", ") : "",
    });

    setShowWineForm(true);
  };

  const updateWineField = (field, value) => {
    setFormWine((currentWine) => ({
      ...currentWine,
      [field]: value,
    }));
  };

  const saveWine = () => {
    if (!formWine.name.trim() || !formWine.price) {
      showToast?.("Nombre y precio son obligatorios.", "error");
      return;
    }

    const wine = {
      ...formWine,
      id: editWine ? editWine.id : Date.now(),
      year: parseInt(formWine.year, 10),
      price: parseFloat(formWine.price),
      stock: parseInt(formWine.stock, 10) || 50,
      tags: formWine.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      image:
        formWine.image ||
        "https://images.vivino.com/thumbs/ApnIiXjcT5Kc33OHgNb9dA_pb_x600.png",
    };

    if (editWine) {
      setWines((currentWines) =>
        currentWines.map((currentWine) =>
          currentWine.id === editWine.id ? wine : currentWine
        )
      );
    } else {
      setWines((currentWines) => [...currentWines, wine]);
    }

    setShowWineForm(false);

    showToast?.(
      editWine ? "Vino actualizado." : "Vino añadido al catálogo.",
      "success"
    );
  };

  const deleteWine = (id) => {
    if (!window.confirm("¿Eliminar este vino del catálogo?")) return;

    setWines((currentWines) =>
      currentWines.filter((wine) => wine.id !== id)
    );

    showToast?.("Vino eliminado.", "success");
  };

  return (
    <div className="page-enter admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <div className="admin-sidebar__brand-main">CAMPOS</div>
          <div className="admin-sidebar__brand-sub">DE SOLANA</div>
          <div className="admin-sidebar__label">Panel de control</div>
        </div>

        <nav className="admin-sidebar__nav">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`admin-sidebar__tab ${
                tab === item.key ? "admin-sidebar__tab--active" : ""
              }`}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="admin-content">
        {tab === "overview" && (
          <section className="admin-section">
            <h2 className="admin-section__title">Resumen General</h2>

            <div className="admin-stats-grid">
              {[
                {
                  label: "Ingresos totales",
                  value: `Bs ${formatPrice(totalRevenue)}`,
                  icon: "💰",
                },
                {
                  label: "Pedidos totales",
                  value: orders.length,
                  icon: "📦",
                },
                {
                  label: "Usuarios registrados",
                  value: users.length,
                  icon: "👤",
                },
                {
                  label: "Vinos en catálogo",
                  value: wines.length,
                  icon: "🍷",
                },
              ].map((stat) => (
                <article key={stat.label} className="admin-stat-card">
                  <div className="admin-stat-card__icon">{stat.icon}</div>

                  <div className="admin-stat-card__value">
                    {stat.value}
                  </div>

                  <div className="admin-stat-card__label">
                    {stat.label}
                  </div>
                </article>
              ))}
            </div>

            <h3 className="admin-section__subtitle">Últimos pedidos</h3>

            {orders.length === 0 ? (
              <p className="admin-empty-text">Sin pedidos aún.</p>
            ) : (
              <div className="admin-list">
                {orders
                  .slice(-5)
                  .reverse()
                  .map((order) => (
                    <article key={order.id} className="admin-recent-order">
                      <div>
                        <span className="admin-recent-order__code">
                          Pedido #{order.id}
                        </span>

                        <span className="admin-recent-order__user">
                          por {order.userName}
                        </span>
                      </div>

                      <div className="admin-recent-order__meta">
                        <span>
                          {new Date(order.date).toLocaleDateString("es-ES")}
                        </span>

                        <strong>Bs {formatPrice(order.total)}</strong>
                      </div>
                    </article>
                  ))}
              </div>
            )}
          </section>
        )}

        {tab === "wines" && (
          <section className="admin-section">
            <div className="admin-section__header">
              <h2 className="admin-section__title">Gestión de Vinos</h2>

              <button type="button" className="btn-primary" onClick={openNew}>
                + Añadir vino
              </button>
            </div>

            <div className="admin-list">
              {wines.map((wine) => (
                <article key={wine.id} className="admin-wine-row">
                  <img
                    src={wine.image}
                    alt={wine.name}
                    className="admin-wine-row__image"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/32x52/6B1F2A/FFFFFF?text=V";
                    }}
                  />

                  <div className="admin-wine-row__info">
                    <p className="admin-wine-row__name">{wine.name}</p>

                    <p className="admin-wine-row__meta">
                      {wine.category} · {wine.region} · {wine.year}
                    </p>
                  </div>

                  <span className="badge badge-wine">{wine.stock} ud.</span>

                  <span className="admin-wine-row__price">
                    Bs {formatPrice(wine.price)}
                  </span>

                  <div className="admin-wine-row__actions">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => openEdit(wine)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => deleteWine(wine.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {tab === "orders" && (
          <section className="admin-section">
            <h2 className="admin-section__title">Todos los Pedidos</h2>

            {orders.length === 0 ? (
              <p className="admin-empty-text admin-empty-text--large">
                No hay pedidos registrados.
              </p>
            ) : (
              <div className="admin-list">
                {orders
                  .slice()
                  .reverse()
                  .map((order) => (
                    <article key={order.id} className="card admin-order-card">
                      <div className="admin-order-card__top">
                        <div>
                          <span className="admin-order-card__code">
                            Pedido #{order.id}
                          </span>

                          <span className="admin-order-card__user">
                            {order.userName} ({order.userEmail})
                          </span>
                        </div>

                        <div className="admin-order-card__summary">
                          <span className="badge badge-green">Completado</span>

                          <span className="admin-order-card__date">
                            {new Date(order.date).toLocaleDateString("es-ES")}
                          </span>

                          <strong className="admin-order-card__total">
                            Bs {formatPrice(order.total)}
                          </strong>
                        </div>
                      </div>

                      <div className="admin-order-card__items">
                        {order.items.map((item) => {
                          const subtotal = item.price * item.qty;

                          return (
                            <div
                              key={item.id}
                              className="admin-order-card__item"
                            >
                              <span>
                                {item.name} ×{item.qty}
                              </span>

                              <span>Bs {formatPrice(subtotal)}</span>
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  ))}
              </div>
            )}
          </section>
        )}

        {tab === "users" && (
          <section className="admin-section">
            <h2 className="admin-section__title">Usuarios Registrados</h2>

            {users.length === 0 ? (
              <p className="admin-empty-text admin-empty-text--large">
                No hay usuarios registrados.
              </p>
            ) : (
              <div className="admin-list">
                {users.map((user) => (
                  <article key={user.id} className="admin-user-row">
                    <div className="admin-user-row__avatar">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="admin-user-row__info">
                      <p className="admin-user-row__name">{user.name}</p>
                      <p className="admin-user-row__email">{user.email}</p>
                    </div>

                    {user.phone && (
                      <span className="admin-user-row__phone">
                        {user.phone}
                      </span>
                    )}

                    <span className="admin-user-row__date">
                      Desde {new Date(user.createdAt).toLocaleDateString("es-ES")}
                    </span>

                    <span className="badge badge-wine">Cliente</span>

                    <span className="admin-user-row__orders">
                      {
                        orders.filter((order) => order.userId === user.id)
                          .length
                      }{" "}
                      pedidos
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {showWineForm && (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowWineForm(false);
            }
          }}
        >
          <div className="modal admin-wine-modal">
            <h2 className="admin-wine-modal__title">
              {editWine ? "Editar vino" : "Añadir nuevo vino"}
            </h2>

            <div className="admin-wine-form">
              <div className="field admin-wine-form__full">
                <label>Nombre del vino *</label>

                <input
                  value={formWine.name}
                  onChange={(e) => updateWineField("name", e.target.value)}
                  placeholder="Reserva Especial"
                />
              </div>

              <div className="field">
                <label>Añada *</label>

                <input
                  type="number"
                  value={formWine.year}
                  onChange={(e) => updateWineField("year", e.target.value)}
                  placeholder="2024"
                />
              </div>

              <div className="field">
                <label>Categoría</label>

                <select
                  value={formWine.category}
                  onChange={(e) => updateWineField("category", e.target.value)}
                >
                  {["Tinto", "Blanco", "Rosé", "Dulce"].map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Precio (Bs) *</label>

                <input
                  type="number"
                  step="0.01"
                  value={formWine.price}
                  onChange={(e) => updateWineField("price", e.target.value)}
                  placeholder="95"
                />
              </div>

              <div className="field">
                <label>Stock (uds.)</label>

                <input
                  type="number"
                  value={formWine.stock}
                  onChange={(e) => updateWineField("stock", e.target.value)}
                  placeholder="50"
                />
              </div>

              <div className="field admin-wine-form__full">
                <label>Región</label>

                <input
                  value={formWine.region}
                  onChange={(e) => updateWineField("region", e.target.value)}
                  placeholder="Tarija, Bolivia"
                />
              </div>

              <div className="field admin-wine-form__full">
                <label>Descripción</label>

                <textarea
                  rows={3}
                  value={formWine.description}
                  onChange={(e) =>
                    updateWineField("description", e.target.value)
                  }
                />
              </div>

              <div className="field admin-wine-form__full">
                <label>URL de imagen</label>

                <input
                  value={formWine.image}
                  onChange={(e) => updateWineField("image", e.target.value)}
                  placeholder="https://..."
                />
              </div>

              <div className="field admin-wine-form__full">
                <label>Etiquetas separadas por comas</label>

                <input
                  value={formWine.tags}
                  onChange={(e) => updateWineField("tags", e.target.value)}
                  placeholder="Reserva, Premium, Frutal"
                />
              </div>
            </div>

            <div className="admin-wine-modal__actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setShowWineForm(false)}
              >
                Cancelar
              </button>

              <button type="button" className="btn-primary" onClick={saveWine}>
                {editWine ? "Guardar cambios" : "Añadir vino"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}