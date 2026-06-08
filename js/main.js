document.addEventListener("DOMContentLoaded", function() {
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav a,.footer-links a").forEach(function(a) { if (a.getAttribute("href") === path) { a.classList.add("active") } });
    var slider = document.querySelector(".hero-slider");
    if (slider) {
        var slides = [].slice.call(slider.querySelectorAll(".slide"));
        var dots = slider.querySelector(".slider-dots");
        var current = 0;
        var timer;
        slides.forEach(function(_, i) {
            var b = document.createElement("button");
            if (i === 0) b.classList.add("active");
            b.addEventListener("click", function() { go(i) });
            dots.appendChild(b)
        });
        var dotBtns = [].slice.call(dots.children);

        function go(i) {
            slides[current].classList.remove("active");
            dotBtns[current].classList.remove("active");
            current = (i + slides.length) % slides.length;
            slides[current].classList.add("active");
            dotBtns[current].classList.add("active")
        }

        function play() { timer = setInterval(function() { go(current + 1) }, 4200) } slider.querySelector(".prev").addEventListener("click", function() { go(current - 1) });
        slider.querySelector(".next").addEventListener("click", function() { go(current + 1) });
        slider.addEventListener("mouseenter", function() { clearInterval(timer) });
        slider.addEventListener("mouseleave", play);
        play()
    }
    document.querySelectorAll("[data-tabs] button").forEach(function(btn) {
        btn.addEventListener("click", function() {
            var box = btn.closest("[data-tabs]");
            box.querySelectorAll("button").forEach(function(b) { b.classList.remove("active") });
            btn.classList.add("active");
            var key = btn.dataset.filter;
            document.querySelectorAll(".profile-card").forEach(function(card) { card.style.display = key === "all" || card.dataset.kind === key ? "grid" : "none" })
        })
    });
    document.querySelectorAll("[data-news-tabs] button").forEach(function(btn) {
        btn.addEventListener("click", function() {
            var box = btn.closest("[data-news-tabs]");
            box.querySelectorAll("button").forEach(function(b) { b.classList.remove("active") });
            btn.classList.add("active");
            var key = btn.dataset.filter;
            document.querySelectorAll(".wide-news").forEach(function(card) { card.style.display = key === "all" || card.dataset.kind === key ? "grid" : "none" })
        })
    });
    document.querySelectorAll(".detail-trigger").forEach(function(btn) {
        btn.addEventListener("click", function() {
            var title = document.getElementById("detail-title");
            var text = document.getElementById("detail-text");
            if (title && text) {
                title.textContent = btn.dataset.title;
                text.textContent = btn.dataset.text;
                title.scrollIntoView({ behavior: "smooth", block: "center" })
            }
        })
    });
    document.querySelectorAll(".product-detail").forEach(function(btn) {
        btn.addEventListener("click", function() {
            var card = btn.closest(".product-card");
            var img = document.getElementById("preview-img");
            var name = document.getElementById("preview-name");
            var desc = document.getElementById("preview-desc");
            var price = document.getElementById("preview-price");
            if (card && img && name && desc && price) {
                img.src = card.dataset.img;
                name.textContent = card.dataset.name;
                desc.textContent = card.dataset.desc;
                price.textContent = card.dataset.price;
                document.querySelector(".product-preview").scrollIntoView({ behavior: "smooth", block: "center" })
            }
        })
    });
    var count = 0,
        total = 0;
    document.querySelectorAll(".add-cart").forEach(function(btn) {
        btn.addEventListener("click", function() {
            count += 1;
            total += Number(btn.dataset.price || 0);
            var c = document.getElementById("cart-count");
            var t = document.getElementById("cart-total");
            if (c) c.textContent = count;
            if (t) t.textContent = "¥" + total
        })
    });
    document.querySelectorAll(".form-check").forEach(function(form) { form.addEventListener("submit", function(e) { e.preventDefault(); var msg = form.querySelector(".form-msg"); var fields = [].slice.call(form.querySelectorAll("input,textarea")); var ok = fields.every(function(el) { return el.value.trim().length > 0 }); var email = form.querySelector('input[type="email"]'); if (email && email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) ok = false; if (msg) { msg.textContent = ok ? "提交成功，粉色消息已经送达。" : "请完整填写信息，并检查邮箱格式。" } if (ok) form.reset() }) });
    var top = document.querySelector(".back-top");
    if (top) {
        window.addEventListener("scroll", function() { top.classList.toggle("show", window.scrollY > 420) });
        top.addEventListener("click", function() { window.scrollTo({ top: 0, behavior: "smooth" }) })
    }
});