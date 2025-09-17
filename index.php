<?php
// الاتصال بقاعدة البيانات
$servername = "localhost";
$username = "root";   // المستخدم الافتراضي
$password = "";       // الباسورد غالبًا فاضي
$dbname = "future_dream";

// إنشاء الاتصال
$conn = new mysqli($servername, $username, $password, $dbname);

// التحقق من الاتصال
if ($conn->connect_error) {
    die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
}

// جلب المنتجات من قاعدة البيانات
$sql = "SELECT * FROM products";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Future Dream - متجر موبايلات</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <div class="logo">Future Dream</div>
        <nav>
            <ul>
                <li><a href="index.php">الرئيسية</a></li>
                <li><a href="#products">المنتجات</a></li>
                <li><a href="#contact">تواصل معنا</a></li>
            </ul>
        </nav>
    </header>

    <section class="hero-section">
        <h1>حيث تلتقي التكنولوجيا بأحلامك</h1>
        <p>اكتشف أحدث الموبايلات بأسعار لا تقاوم.</p>
        <a href="#products" class="btn">تصفح المنتجات</a>
    </section>

    <section id="products" class="products-section">
        <h2>أحدث الموبايلات</h2>
        <div class="product-grid">
            <?php
            if ($result->num_rows > 0) {
                while($row = $result->fetch_assoc()) {
                    echo '<div class="product-card">';
                    echo '<img src="images/' . $row["image"] . '" alt="صورة المنتج">';
                    echo '<h3>' . $row["name"] . '</h3>';
                    echo '<p>' . $row["description"] . '</p>';
                    echo '<p class="price">' . $row["price"] . ' جنيه</p>';
                    echo '<a href="#" class="btn-product">إضافة إلى السلة</a>';
                    echo '</div>';
                }
            } else {
                echo "<p>لا توجد منتجات حالياً.</p>";
            }
            ?>
        </div>
    </section>

    <section id="contact" class="contact-section">
        <h2>تواصل معنا</h2>
        <div class="contact-info">
            <p><strong>العنوان:</strong> سوهاج، شارع عالم التصوير، بجوار مطعم الصديقان</p>
            <p><strong>الهاتف:</strong> 01044070490 أو 01111349853</p>
        </div>
        <form class="contact-form">
            <input type="text" placeholder="الاسم" required>
            <input type="email" placeholder="البريد الإلكتروني" required>
            <textarea placeholder="رسالتك" required></textarea>
            <button type="submit" class="btn">إرسال</button>
        </form>
    </section>

    <footer>
        <p>&copy; 2024 Future Dream. جميع الحقوق محفوظة.</p>
    </footer>

</body>
</html>

<?php
$conn->close();
?>
