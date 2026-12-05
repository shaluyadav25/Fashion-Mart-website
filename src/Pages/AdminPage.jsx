import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Handbag, LayoutDashboard, LogOut, Menu, Package, RefreshCw, ShoppingBag, X } from "lucide-react";
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetAdminProductsQuery,
  useGetOrdersQuery,
  useUpdateOrderMutation,
  useUpdateProductMutation,
} from "../services/adminApi";
import { products as storefrontProducts } from "../data/products";

const navigation = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "products", label: "Products", Icon: Package },
  { id: "orders", label: "Orders", Icon: ShoppingBag },
];

const emptyProduct = { title: "", category: "", price: "", oldPrice: "", image: "", tag: "", active: true };
const money = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
const requestError = (error) => error?.data?.message || error?.error || "Something went wrong. Please try again.";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("fashion-mart-user") || "null");
  } catch {
    return null;
  }
}

function StateTag({ children, positive = false }) {
  return <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-xs font-medium ${positive ? "bg-pink-100 text-pink-900" : "bg-gray-100 text-gray-800"}`}>{children}</span>;
}

function AdminPage() {
  const user = readUser();
  const token = localStorage.getItem("fashion-mart-token");
  if (!token || !user) {
    return <AccessMessage title="Admin sign-in required" message="Sign in with an admin account to manage the shop." action={<Link to="/login?redirect=/admin" className="inline-flex min-h-11 items-center rounded-md bg-[#211923] px-4 font-semibold text-white">Sign in</Link>} />;
  }
  if (user.role !== "admin") {
    return <AccessMessage title="Admin access only" message="This account does not have permission to manage the shop." action={<Link to="/" className="font-semibold text-[#9d1c68] underline">Return to Fashion Mart</Link>} />;
  }
  return <AdminWorkspace user={user} />;
}

function AccessMessage({ title, message, action }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#fbf7f8] px-5 text-[#201b24]">
      <section className="max-w-md">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-base text-gray-700">{message}</p>
        <div className="mt-6">{action}</div>
      </section>
    </main>
  );
}

function AdminWorkspace({ user }) {
  const navigate = useNavigate();
  const [view, setView] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editor, setEditor] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const { data: productData, isLoading: productsLoading, isError: productsFailed, error: productsError, refetch: refetchProducts } = useGetAdminProductsQuery();
  const { data: orderData, isLoading: ordersLoading, isError: ordersFailed, error: ordersError, refetch: refetchOrders } = useGetOrdersQuery();
  const [createProduct, createState] = useCreateProductMutation();
  const [updateProduct, updateState] = useUpdateProductMutation();
  const [deleteProduct, deleteState] = useDeleteProductMutation();
  const [updateOrder, orderUpdateState] = useUpdateOrderMutation();
  const productList = useMemo(() => productData?.products || [], [productData]);
  const orderList = useMemo(() => orderData?.orders || [], [orderData]);
  const busy = createState.isLoading || updateState.isLoading || deleteState.isLoading || orderUpdateState.isLoading;
  const errorMessage = actionError || (productsFailed ? requestError(productsError) : "") || (ordersFailed ? requestError(ordersError) : "");

  const filteredProducts = useMemo(() => productList.filter((product) =>
    `${product.title} ${product.category}`.toLowerCase().includes(search.trim().toLowerCase()),
  ), [productList, search]);
  const filteredOrders = useMemo(() => orderList.filter((order) =>
    `${order._id} ${order.user?.name || ""} ${order.user?.email || ""} ${order.status}`.toLowerCase().includes(search.trim().toLowerCase()),
  ), [orderList, search]);
  const openOrders = orderList.filter((order) => !["delivered", "cancelled"].includes(order.status)).length;
  const unpaidOrders = orderList.filter((order) => order.paymentStatus !== "paid" && order.status !== "cancelled").length;
  const stats = [
    { label: "Products", value: productsLoading || productsFailed ? "-" : productList.length },
    { label: "Active listings", value: productsLoading || productsFailed ? "-" : productList.filter((product) => product.active).length },
    { label: "Open orders", value: ordersLoading || ordersFailed ? "-" : openOrders },
    { label: "COD to collect", value: ordersLoading || ordersFailed ? "-" : unpaidOrders },
  ];
  const title = navigation.find((item) => item.id === view)?.label || "Overview";

  const changeView = (nextView) => {
    setView(nextView);
    setSearch("");
    setMobileMenuOpen(false);
    setActionError("");
    setActionMessage("");
    setEditor(null);
  };

  const signOut = () => {
    localStorage.removeItem("fashion-mart-token");
    localStorage.removeItem("fashion-mart-user");
    navigate("/login");
  };

  const editProduct = (product) => {
    setActionError("");
    setActionMessage("");
    setEditor(product ? { ...product } : { ...emptyProduct });
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = {
      title: String(form.get("title")).trim(),
      category: String(form.get("category")).trim(),
      price: Number(form.get("price")),
      oldPrice: form.get("oldPrice") ? Number(form.get("oldPrice")) : undefined,
      image: String(form.get("image")).trim(),
      tag: String(form.get("tag")).trim() || undefined,
      active: form.get("active") === "true",
    };
    setActionError("");
    setActionMessage("");
    try {
      if (editor._id) await updateProduct({ id: editor._id, ...product }).unwrap();
      else await createProduct(product).unwrap();
      setEditor(null);
      setActionMessage(editor._id ? "Product updated." : "Product added.");
    } catch (error) {
      setActionError(requestError(error));
    }
  };

  const removeProduct = async (product) => {
    if (!window.confirm(`Delete "${product.title}" from the catalog?`)) return;
    setActionError("");
    setActionMessage("");
    try {
      await deleteProduct(product._id).unwrap();
      setActionMessage("Product deleted.");
    } catch (error) {
      setActionError(requestError(error));
    }
  };

  const changeOrder = async (order, changes) => {
    setActionError("");
    setActionMessage("");
    try {
      await updateOrder({ id: order._id, ...changes }).unwrap();
      setActionMessage("Order updated.");
    } catch (error) {
      setActionError(requestError(error));
    }
  };

  const refresh = () => {
    refetchProducts();
    refetchOrders();
  };

  const renderNavigation = () => navigation.map(({ id, label, Icon }) => (
    <button
      key={id}
      type="button"
      onClick={() => changeView(id)}
      aria-current={view === id ? "page" : undefined}
      className={`flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d1c68] lg:min-h-9 ${view === id ? "bg-pink-100 font-medium text-pink-950" : "text-gray-700 hover:bg-white"}`}
    >
      <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
      {label}
    </button>
  ));

  const renderProductSummary = (product) => {
    const localImage = storefrontProducts.find((item) => String(item.id) === String(product._id))?.image;
    return (
      <div className="flex min-w-0 items-center gap-3">
        <img src={localImage || product.image} alt="" className="h-11 w-10 shrink-0 rounded object-cover" />
        <div className="min-w-0">
          <p className="truncate font-medium text-gray-950">{product.title}</p>
          <p className="mt-1 text-sm text-gray-700">{product.category}</p>
        </div>
      </div>
    );
  };

  const renderProductActions = (product) => (
    <div className="flex items-center gap-3">
      <button type="button" onClick={() => editProduct(product)} className="min-h-11 font-medium text-[#86185a] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-[#9d1c68] md:min-h-10">Edit</button>
      <button type="button" disabled={busy} onClick={() => removeProduct(product)} className="min-h-11 font-medium text-rose-800 underline underline-offset-2 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-rose-700 md:min-h-10">Delete</button>
    </div>
  );

  const renderOrderActions = (order) => (
    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor={`order-status-${order._id}`}>Status for order {order._id.slice(-8)}</label>
      <select
        id={`order-status-${order._id}`}
        value={order.status}
        disabled={busy || order.status === "cancelled" || order.paymentStatus === "paid"}
        onChange={(event) => changeOrder(order, { status: event.target.value })}
        className="min-h-11 rounded-md border border-gray-300 bg-white px-2 text-sm text-gray-900 focus-visible:outline-2 focus-visible:outline-[#9d1c68] md:min-h-10"
      >
        {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((status) => <option key={status} value={status}>{status}</option>)}
      </select>
      {order.status === "delivered" && order.paymentStatus !== "paid" && (
        <button type="button" disabled={busy} onClick={() => changeOrder(order, { paymentStatus: "paid" })} className="min-h-11 rounded-md bg-[#211923] px-3 text-sm font-medium text-white hover:bg-[#443341] disabled:opacity-50 md:min-h-10">
          Mark collected
        </button>
      )}
    </div>
  );

  return (
    <div data-ui className="min-h-screen bg-[#fbf7f8] text-[#201b24] lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden min-h-screen flex-col border-r border-[#eadfe5] bg-[#f8f2f5] px-4 py-6 lg:flex">
        <Link to="/" className="flex items-center gap-3 px-2 text-gray-950" aria-label="Fashion Mart storefront">
          <Handbag size={24} className="text-[#9d1c68]" aria-hidden="true" />
          <span className="font-semibold">Fashion Mart</span>
        </Link>
        <p className="mt-1 px-2 text-sm text-gray-700">Store admin</p>
        <p className="mt-8 px-3 text-sm text-gray-700">Manage your store</p>
        <nav aria-label="Admin sections" className="mt-3 space-y-1">{renderNavigation()}</nav>
        <div className="mt-auto border-t border-[#eadfe5] pt-4">
          <p className="truncate px-2 text-sm font-medium">{user.name}</p>
          <p className="mt-1 truncate px-2 text-sm text-gray-700">{user.email}</p>
          <button type="button" onClick={signOut} className="mt-3 flex min-h-10 w-full items-center gap-2 rounded-md px-2 text-sm text-gray-700 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#9d1c68]">
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-12 items-center justify-between border-b border-[#eadfe5] bg-[#f8f2f5] px-4 lg:hidden">
          <span className="font-semibold">Fashion Mart · {title}</span>
          <button type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open admin menu" className="grid h-11 w-11 place-items-center rounded-md hover:bg-white focus-visible:outline-2 focus-visible:outline-[#9d1c68]">
            <Menu size={20} aria-hidden="true" />
          </button>
        </header>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-white p-5 lg:hidden">
            <div className="flex items-center justify-between">
              <span className="font-semibold">Fashion Mart · Store admin</span>
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close admin menu" className="grid h-11 w-11 place-items-center rounded-md hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#9d1c68]">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Admin sections" className="mt-8 space-y-2">{renderNavigation()}</nav>
            <button type="button" onClick={signOut} className="mt-8 flex min-h-11 items-center gap-2 text-sm text-gray-700">
              <LogOut size={16} aria-hidden="true" /> Sign out
            </button>
          </div>
        )}

        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">{view === "overview" ? "Store overview" : title}</h1>
              <p className="mt-1 text-sm text-gray-700">{view === "orders" ? "Review delivery progress and COD collection." : view === "products" ? "Update the products shown in your catalog." : "Products and cash-on-delivery orders at a glance."}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={refresh} aria-label="Refresh store data" className="grid h-10 w-10 place-items-center rounded-md border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-[#9d1c68]">
                <RefreshCw size={17} aria-hidden="true" />
              </button>
              {(view === "overview" || view === "products") && (
                <button type="button" onClick={() => { changeView("products"); editProduct(null); }} className="min-h-11 rounded-md bg-[#211923] px-4 text-sm font-semibold text-white hover:bg-[#443341] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d1c68] md:min-h-10">
                  Add product
                </button>
              )}
            </div>
          </header>

          {errorMessage && <p role="alert" className="mt-5 rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-900">{errorMessage}</p>}
          {actionMessage && <p role="status" className="mt-5 rounded-md bg-pink-50 px-4 py-3 text-sm text-pink-950">{actionMessage}</p>}

          <section aria-label="Store totals" className="mt-6 grid grid-cols-2 overflow-hidden rounded-lg border border-[#e8dfe4] bg-white sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label} className={`min-h-[88px] px-4 py-4 sm:px-5 ${index % 2 === 1 ? "border-l border-[#eee8eb]" : ""} ${index > 0 ? "sm:border-l sm:border-[#eee8eb]" : ""} ${index > 1 ? "border-t border-[#eee8eb] sm:border-t-0" : ""}`}>
                <p className="text-sm text-gray-700">{stat.label}</p>
                <p className="mt-1 text-2xl font-medium tabular-nums text-gray-950">{stat.value}</p>
              </div>
            ))}
          </section>

          {view === "overview" && (
            <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
              <section className="min-w-0 rounded-lg border border-[#e8dfe4] bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">Recent orders</h2>
                    <p className="mt-1 text-sm text-gray-700">{ordersLoading ? "Loading orders…" : `${orderList.length} orders in total`}</p>
                  </div>
                  <button type="button" onClick={() => changeView("orders")} className="min-h-11 whitespace-nowrap rounded-md border border-gray-300 px-3 text-sm font-medium hover:bg-gray-50 md:min-h-9">View orders</button>
                </div>
                {ordersLoading ? <p className="py-8 text-sm text-gray-700">Loading orders…</p> : ordersFailed ? <p className="py-8 text-sm text-gray-700">Orders could not be loaded.</p> : orderList.length === 0 ? <p className="py-8 text-sm text-gray-700">No orders yet.</p> : (
                  <div className="mt-3 divide-y divide-[#eee8eb]">
                    {orderList.slice(0, 5).map((order) => (
                      <div key={order._id} className="flex min-h-14 items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">Order {order._id.slice(-8)}</p>
                          <p className="mt-1 truncate text-sm text-gray-700">{order.user?.name || order.user?.email || "Customer"}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-medium tabular-nums">{money(order.total)}</p>
                          <p className="mt-1 text-sm capitalize text-gray-700">{order.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
              <section className="min-w-0 rounded-lg border border-[#e8dfe4] bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">Catalog</h2>
                    <p className="mt-1 text-sm text-gray-700">{productsLoading ? "Loading products…" : `${productList.length} products`}</p>
                  </div>
                  <button type="button" onClick={() => changeView("products")} className="min-h-11 whitespace-nowrap rounded-md border border-gray-300 px-3 text-sm font-medium hover:bg-gray-50 md:min-h-9">Manage</button>
                </div>
                {productsLoading ? <p className="py-8 text-sm text-gray-700">Loading products…</p> : productsFailed ? <p className="py-8 text-sm text-gray-700">Products could not be loaded.</p> : productList.length === 0 ? <p className="py-8 text-sm text-gray-700">No products in the catalog.</p> : (
                  <div className="mt-3 divide-y divide-[#eee8eb]">
                    {productList.slice(0, 5).map((product) => (
                      <div key={product._id} className="flex min-h-14 items-center justify-between gap-3 py-2">
                        {renderProductSummary(product)}
                        <span className="shrink-0 text-sm font-medium tabular-nums">{money(product.price)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {view === "products" && (
            <section className="mt-6">
              {editor && (
                <form onSubmit={saveProduct} className="mb-6 rounded-lg border border-[#e8dfe4] bg-white p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold">{editor._id ? "Edit product" : "Add a product"}</h2>
                    <button type="button" onClick={() => setEditor(null)} className="min-h-11 px-2 text-sm font-medium text-gray-700 underline md:min-h-10">Close</button>
                  </div>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <label className="text-sm font-medium">Product name
                      <input required name="title" maxLength="160" value={editor.title} onChange={(event) => setEditor({ ...editor, title: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium">Category
                      <input required name="category" maxLength="60" value={editor.category} onChange={(event) => setEditor({ ...editor, category: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium">Price (₹)
                      <input required name="price" type="number" min="0" step="0.01" value={editor.price} onChange={(event) => setEditor({ ...editor, price: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal tabular-nums focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium">Original price (₹)
                      <input name="oldPrice" type="number" min="0" step="0.01" value={editor.oldPrice ?? ""} onChange={(event) => setEditor({ ...editor, oldPrice: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal tabular-nums focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium sm:col-span-2">Image URL or path
                      <input required name="image" type="text" maxLength="500" value={editor.image} onChange={(event) => setEditor({ ...editor, image: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium">Tag
                      <input name="tag" maxLength="40" value={editor.tag || ""} onChange={(event) => setEditor({ ...editor, tag: event.target.value })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 px-3 font-normal focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                    </label>
                    <label className="text-sm font-medium">Visibility
                      <select name="active" value={String(editor.active)} onChange={(event) => setEditor({ ...editor, active: event.target.value === "true" })} className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 bg-white px-3 focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10">
                        <option value="true">Active</option>
                        <option value="false">Hidden</option>
                      </select>
                    </label>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={busy} className="min-h-11 rounded-md bg-[#211923] px-4 text-sm font-semibold text-white hover:bg-[#443341] disabled:opacity-50 sm:min-h-10">{busy ? "Saving…" : editor._id ? "Save changes" : "Add product"}</button>
                    <button type="button" onClick={() => setEditor(null)} className="min-h-11 px-3 text-sm font-medium text-gray-700 hover:underline sm:min-h-10">Cancel</button>
                  </div>
                </form>
              )}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="block w-full max-w-sm text-sm font-medium">Search products
                  <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or category" className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 bg-white px-3 font-normal placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                </label>
                <p className="text-sm text-gray-700" aria-live="polite">{productsLoading ? "Loading…" : `${filteredProducts.length} of ${productList.length} products`}</p>
              </div>
              {productsLoading ? <p className="py-12 text-center text-sm text-gray-700">Loading catalog…</p> : productsFailed ? <p role="alert" className="py-12 text-center text-sm text-rose-900">{requestError(productsError)}</p> : filteredProducts.length === 0 ? <p className="py-12 text-center text-sm text-gray-700">{productList.length ? "No products match this search." : "No products yet. Add the first product to the catalog."}</p> : (
                <div className="mt-4 rounded-lg border border-[#e8dfe4] bg-white px-4 sm:px-5">
                  <div className="hidden min-h-10 items-center gap-4 border-b border-[#e8dfe4] text-sm text-gray-700 md:grid md:grid-cols-[minmax(220px,2fr)_1fr_0.8fr_0.8fr_auto]">
                    <span>Product</span><span>Category</span><span className="text-right">Price</span><span>Visibility</span><span>Actions</span>
                  </div>
                  <div className="divide-y divide-[#eee8eb]">
                    {filteredProducts.map((product) => (
                      <article key={product._id} className="grid gap-3 py-4 md:min-h-[68px] md:grid-cols-[minmax(220px,2fr)_1fr_0.8fr_0.8fr_auto] md:items-center md:gap-4">
                        {renderProductSummary(product)}
                        <p className="text-sm text-gray-700 md:hidden">{product.category}</p>
                        <p className="text-sm font-medium tabular-nums md:text-right">{money(product.price)}{product.oldPrice ? <span className="ml-2 font-normal text-gray-600 line-through">{money(product.oldPrice)}</span> : null}</p>
                        <div><StateTag positive={product.active}>{product.active ? "Active" : "Hidden"}</StateTag></div>
                        {renderProductActions(product)}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {view === "orders" && (
            <section className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="block w-full max-w-sm text-sm font-medium">Search orders
                  <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Order ID or customer" className="mt-1 block min-h-11 w-full rounded-md border border-gray-300 bg-white px-3 font-normal placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-[#9d1c68] sm:min-h-10" />
                </label>
                <p className="text-sm text-gray-700" aria-live="polite">{ordersLoading ? "Loading…" : `${filteredOrders.length} of ${orderList.length} orders`}</p>
              </div>
              {ordersLoading ? <p className="py-12 text-center text-sm text-gray-700">Loading orders…</p> : ordersFailed ? <p role="alert" className="py-12 text-center text-sm text-rose-900">{requestError(ordersError)}</p> : filteredOrders.length === 0 ? <p className="py-12 text-center text-sm text-gray-700">{orderList.length ? "No orders match this search." : "No COD orders yet."}</p> : (
                <div className="mt-4 rounded-lg border border-[#e8dfe4] bg-white px-4 sm:px-5">
                  <div className="hidden min-h-10 items-center gap-4 border-b border-[#e8dfe4] text-sm text-gray-700 md:grid md:grid-cols-[1.3fr_0.9fr_0.7fr_0.9fr_1.4fr]">
                    <span>Order and customer</span><span>Placed</span><span className="text-right">Total</span><span>Payment</span><span>Fulfilment</span>
                  </div>
                  <div className="divide-y divide-[#eee8eb]">
                    {filteredOrders.map((order) => (
                      <article key={order._id} className="grid gap-3 py-4 md:min-h-[72px] md:grid-cols-[1.3fr_0.9fr_0.7fr_0.9fr_1.4fr] md:items-center md:gap-4">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">#{order._id.slice(-8)} · {order.user?.name || "Customer"}</p>
                          <p className="mt-1 truncate text-sm text-gray-700">{order.user?.email || "-"}</p>
                        </div>
                        <p className="text-sm text-gray-700">{new Date(order.createdAt).toLocaleDateString()}</p>
                        <p className="text-sm font-medium tabular-nums md:text-right">{money(order.total)}</p>
                        <div className="flex items-center gap-2">
                          <StateTag positive={order.paymentStatus === "paid"}>{order.paymentStatus === "paid" ? "Collected" : "COD due"}</StateTag>
                        </div>
                        {renderOrderActions(order)}
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminPage;
