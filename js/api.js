// API 调用封装
async function generateImage(prompt, apiKey) {
    try {
        const response = await fetch(CONFIG.apiEndpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: CONFIG.model,
                prompt: prompt,
                size: CONFIG.size,
                aspect_ratio: CONFIG.aspectRatio,
                response_format: CONFIG.responseFormat
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(
                errorData?.error?.message ||
                `API 调用失败，状态码：${response.status}`
            );
        }

        const data = await response.json();

        if (!data.data || !data.data[0] || (!data.data[0].url && !data.data[0].b64_json)) {
            throw new Error("API 返回数据格式错误");
        }

        // 返回图片URL或base64
        return {
            url: data.data[0].url,
            b64_json: data.data[0].b64_json,
            usage: data.usage
        };
    } catch (error) {
        console.error("生成图片失败:", error);
        throw error;
    }
}

// 下载图片
async function downloadImage(imageUrl, filename = "儿童识字小报.png") {
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        return true;
    } catch (error) {
        console.error("下载图片失败:", error);
        throw error;
    }
}