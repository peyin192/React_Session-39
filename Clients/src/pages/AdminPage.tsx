import { courses } from "../db";

const Sidebar = () => (
  <aside className="sidebar">
    <h3>Admin Panel</h3>
    <ul>
      <li>
        <a href="#" className="active">
          Tổng quan
        </a>
      </li>
      <li>
        <a href="#">Quản lý Khóa học</a>
      </li>
    </ul>
  </aside>
);

const AdminPage = () => {
  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-content">
        <h2>Tổng quan</h2>
        <p>Chào mừng đến với trang quản trị!</p>
        <p>
          Hiện có tổng cộng <strong>{courses.length}</strong> khóa học trong hệ
          thống.
        </p>
      </main>
    </div>
  );
};

export default AdminPage;
