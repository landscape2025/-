// 等待整个页面的HTML结构加载完成后再执行脚本
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 原有的点击计数器功能 ---
    let count = 0;
    const button = document.getElementById('clickButton');
    const display = document.getElementById('counterDisplay');

    if (button && display) {
        button.addEventListener('click', function() {
            count++;
            display.textContent = '当前计数: ' + count;
        });
    }

    // --- ▼▼▼ 新增的功能：获取并显示B站粉丝数 ▼▼▼ ---
    
    // 定义一个异步函数来获取数据
    async function fetchBiliFollowers() {
        const followerCountElement = document.getElementById('bili-followers-count');
        
        // 后端API的地址
        const apiUrl = 'http://localhost:3000/api/get-followers';

        try {
            // 发送网络请求
            const response = await fetch(apiUrl);
            
            // 检查请求是否成功
            if (!response.ok) {
                throw new Error('网络响应错误');
            }
            
            // 解析返回的JSON数据
            const data = await response.json();
            
            // 更新页面上的粉丝数
            if (data.success && data.followers !== undefined) {
                // 使用 toLocaleString() 可以让数字带上千位分隔符，例如 1,372
                followerCountElement.textContent = data.followers.toLocaleString();
            } else {
                followerCountElement.textContent = '获取失败';
            }
        } catch (error) {
            console.error('获取B站粉丝数时出错:', error);
            followerCountElement.textContent = '加载失败';
        }
    }

    // 页面加载后立即调用这个函数
    fetchBiliFollowers();
});