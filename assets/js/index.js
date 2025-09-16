"use strict";

// 平滑滚动与激活状态切换
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// 滚动激活逻辑
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-list-a, .mobile-list-a");
  const scrollPosition = window.scrollY + window.innerHeight * 0.3; // 动态计算阈值

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      const id = section.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.remove("pc-nav-active", "mobile-nav-active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add(
            link.closest(".pc-nav-box") ? "pc-nav-active" : "mobile-nav-active"
          );
        }
      });
    }
  });
});

// 移动端菜单点击反馈
document.querySelectorAll(".mobile-list-a").forEach((link) => {
  link.addEventListener("click", () => {
    link.classList.add("mobile-tap-feedback");
    setTimeout(() => {
      link.classList.remove("mobile-tap-feedback");
    }, 200);
  });
});

// 滚动评论
document.addEventListener("DOMContentLoaded", function () {
  const commentWrapper = document.querySelector(".comment-wrapper");

  // 确保评论项数量足够实现无缝滚动
  if (commentWrapper) {
    // 复制评论项到wrapper中（已直接在HTML中实现）

    // 动态计算动画时间（可选）
    const commentItems = document.querySelectorAll(".comment-item");
    if (commentItems.length > 0) {
      const itemWidth = commentItems[0].offsetWidth + 20; // 宽度 + 间距
      const totalWidth = itemWidth * commentItems.length;

      // 根据总宽度调整动画时间（基础时间+每像素额外时间）
      const duration = 10 + totalWidth * 0.0005;

      // 创建样式元素
      const style = document.createElement("style");
      style.textContent = `
        @keyframes scrollComments {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${totalWidth / 2}px); }
        }
        .comment-wrapper {
          animation: scrollComments ${duration}s linear infinite;
        }
      `;
      document.head.appendChild(style);
    }
  }
});


// 复制
document.addEventListener("DOMContentLoaded", function() {
  const copyBtn = document.querySelector(".copy-btn");
  const wxElement = document.querySelector(".wx");
  
  if (copyBtn && wxElement) {
    copyBtn.addEventListener("click", function() {
      const textToCopy = wxElement.textContent;
      
      // 使用 Clipboard API 复制文本
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          // 复制成功反馈
          const originalText = copyBtn.querySelector(".copy-text").textContent;
          copyBtn.querySelector(".copy-text").textContent = "已复制!";
          copyBtn.classList.add("copy-success");
          
          // 2秒后恢复原状
          setTimeout(() => {
            copyBtn.querySelector(".copy-text").textContent = originalText;
            copyBtn.classList.remove("copy-success");
          }, 2000);
        })
        .catch(err => {
          console.error('复制失败:', err);
          alert("复制失败，请手动复制微信号");
        });
    });
  }
});






