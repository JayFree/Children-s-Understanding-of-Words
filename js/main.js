// 主逻辑文件
document.addEventListener("DOMContentLoaded", function() {
    // 获取DOM元素
    const apiKeyInput = document.getElementById("apiKey");
    const saveApiKeyBtn = document.getElementById("saveApiKey");
    const sceneSelect = document.getElementById("sceneSelect");
    const customSceneInput = document.getElementById("customScene");
    const titleInput = document.getElementById("title");
    const coreVocabTextarea = document.getElementById("coreVocab");
    const itemVocabTextarea = document.getElementById("itemVocab");
    const envVocabTextarea = document.getElementById("envVocab");
    const generatePromptBtn = document.getElementById("generatePrompt");
    const promptCode = document.getElementById("promptCode");
    const generateImageBtn = document.getElementById("generateImage");
    const downloadImageBtn = document.getElementById("downloadImage");
    const resultImage = document.getElementById("resultImage");
    const placeholder = document.getElementById("placeholder");
    const loading = document.getElementById("loading");

    // 初始化
    init();

    function init() {
        // 填充场景下拉选项
        populateSceneOptions();

        // 加载已保存的API Key
        const savedApiKey = getApiKey();
        if (savedApiKey) {
            apiKeyInput.value = savedApiKey;
        }

        // 绑定事件
        bindEvents();

        // 检查按钮状态
        updateButtonStates();
    }

    // 填充场景下拉选项
    function populateSceneOptions() {
        const scenes = getAllScenes();
        scenes.forEach(scene => {
            const option = document.createElement("option");
            option.value = scene;
            option.textContent = scene;
            sceneSelect.appendChild(option);
        });
    }

    // 绑定事件
    function bindEvents() {
        // 保存API Key
        saveApiKeyBtn.addEventListener("click", handleSaveApiKey);

        // 场景选择变化
        sceneSelect.addEventListener("change", handleSceneChange);

        // 自定义场景输入
        customSceneInput.addEventListener("input", handleCustomSceneInput);

        // 生成提示词
        generatePromptBtn.addEventListener("click", handleGeneratePrompt);

        // 生成图片
        generateImageBtn.addEventListener("click", handleGenerateImage);

        // 下载图片
        downloadImageBtn.addEventListener("click", handleDownloadImage);

        // 监听输入变化，更新按钮状态
        [apiKeyInput, sceneSelect, customSceneInput, titleInput, coreVocabTextarea, itemVocabTextarea, envVocabTextarea].forEach(el => {
            el.addEventListener("input", updateButtonStates);
        });
    }

    // 保存API Key
    function handleSaveApiKey() {
        const apiKey = apiKeyInput.value.trim();
        if (!apiKey) {
            alert("请输入有效的API Key");
            return;
        }
        saveApiKey(apiKey);
        alert("API Key 已保存到本地");
        updateButtonStates();
    }

    // 场景选择变化
    function handleSceneChange() {
        const selectedScene = sceneSelect.value;
        if (!selectedScene) {
            // 清空
            titleInput.value = "";
            coreVocabTextarea.value = "";
            itemVocabTextarea.value = "";
            envVocabTextarea.value = "";
            return;
        }

        // 清空自定义场景
        customSceneInput.value = "";

        // 获取对应词汇
        const vocab = getVocabulary(selectedScene);
        if (vocab) {
            titleInput.value = vocab.title;
            coreVocabTextarea.value = vocab.core.join("\n");
            itemVocabTextarea.value = vocab.items.join("\n");
            envVocabTextarea.value = vocab.environment.join("\n");
        }

        updateButtonStates();
    }

    // 自定义场景输入
    function handleCustomSceneInput() {
        const customScene = customSceneInput.value.trim();
        if (customScene) {
            // 清空选择的场景
            sceneSelect.value = "";

            // 使用通用词汇
            const fallback = getFallbackVocabulary();
            titleInput.value = fallback.title.replace("快乐识字小报", `快乐${customScene}`);
            coreVocabTextarea.value = fallback.core.join("\n");
            itemVocabTextarea.value = fallback.items.join("\n");
            envVocabTextarea.value = fallback.environment.join("\n");
        }
        updateButtonStates();
    }

    // 生成提示词
    function handleGeneratePrompt() {
        if (!validateForm()) {
            return;
        }

        const scene = getCurrentScene();
        const title = titleInput.value.trim();
        const coreVocab = coreVocabTextarea.value;
        const itemVocab = itemVocabTextarea.value;
        const envVocab = envVocabTextarea.value;

        const prompt = generatePrompt(scene, title, coreVocab, itemVocab, envVocab);
        promptCode.textContent = prompt;

        updateButtonStates();
    }

    // 生成图片
    async function handleGenerateImage() {
        if (!validateForm(true)) {
            return;
        }

        const scene = getCurrentScene();
        const title = titleInput.value.trim();
        const coreVocab = coreVocabTextarea.value;
        const itemVocab = itemVocabTextarea.value;
        const envVocab = envVocabTextarea.value;

        const prompt = generatePrompt(scene, title, coreVocab, itemVocab, envVocab);
        const apiKey = getApiKey();

        // 显示加载状态
        showLoading(true);
        generateImageBtn.disabled = true;

        try {
            const result = await generateImage(prompt, apiKey);

            // 显示图片
            if (result.url) {
                resultImage.src = result.url;
                resultImage.dataset.imageUrl = result.url;
            } else if (result.b64_json) {
                resultImage.src = `data:image/png;base64,${result.b64_json}`;
                resultImage.dataset.imageUrl = resultImage.src;
            }

            placeholder.style.display = "none";
            resultImage.style.display = "block";
            downloadImageBtn.disabled = false;

            alert("图片生成成功！");
        } catch (error) {
            alert(`生成失败：${error.message}`);
        } finally {
            showLoading(false);
            generateImageBtn.disabled = false;
        }
    }

    // 下载图片
    async function handleDownloadImage() {
        const imageUrl = resultImage.dataset.imageUrl;
        if (!imageUrl) {
            alert("没有可下载的图片");
            return;
        }

        const scene = getCurrentScene();
        const filename = `儿童识字小报_${scene}.png`;

        try {
            downloadImageBtn.disabled = true;
            await downloadImage(imageUrl, filename);
            alert("图片下载成功！");
        } catch (error) {
            alert(`下载失败：${error.message}`);
        } finally {
            downloadImageBtn.disabled = false;
        }
    }

    // 获取当前场景（优先自定义，其次选择的）
    function getCurrentScene() {
        const customScene = customSceneInput.value.trim();
        if (customScene) {
            return customScene;
        }
        return sceneSelect.value;
    }

    // 表单验证
    function validateForm(forImageGeneration = false) {
        const apiKey = getApiKey();
        if (forImageGeneration && !apiKey) {
            alert("请先设置并保存API Key");
            return false;
        }

        const scene = getCurrentScene();
        if (!scene) {
            alert("请选择或输入场景");
            return false;
        }

        const title = titleInput.value.trim();
        if (!title) {
            alert("请输入小报标题");
            return false;
        }

        const coreVocab = coreVocabTextarea.value.trim();
        const itemVocab = itemVocabTextarea.value.trim();
        const envVocab = envVocabTextarea.value.trim();

        if (!coreVocab || !itemVocab || !envVocab) {
            alert("请完善词汇列表");
            return false;
        }

        return true;
    }

    // 更新按钮状态
    function updateButtonStates() {
        const hasApiKey = !!getApiKey();
        const hasScene = !!getCurrentScene();
        const hasTitle = !!titleInput.value.trim();
        const hasVocab = !!coreVocabTextarea.value.trim() && !!itemVocabTextarea.value.trim() && !!envVocabTextarea.value.trim();
        const hasPrompt = !!promptCode.textContent.trim();

        // 生成提示词按钮
        generatePromptBtn.disabled = !(hasScene && hasTitle && hasVocab);

        // 生成图片按钮
        generateImageBtn.disabled = !(hasApiKey && hasScene && hasTitle && hasVocab);

        // 下载按钮默认禁用，只有图片生成后才启用
    }

    // 显示/隐藏加载状态
    function showLoading(show) {
        if (show) {
            loading.style.display = "block";
            placeholder.style.display = "none";
            resultImage.style.display = "none";
        } else {
            loading.style.display = "none";
        }
    }
});