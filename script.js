// ===================== 全局配置 =====================

// 规则配置
const ruleSets = [
    // OpenCode 免费模型额度按出口 IP 计，共享机场 IP 会被判用尽，强制直连
    {
        group: "DIRECT",
        position: 1,
        rules: [
            "DOMAIN-SUFFIX,opencode.ai",
        ]
    },
    {
        group: "REJECT",
        position: 1,
        rules: [
            // "DOMAIN-SUFFIX,adobe.com",
            // 'PROCESS-NAME,Adobe Premiere Pro.exe',
        ]
    },
    // Steam 国内/下载/CDN直连(必须最优先，防止被下面 Steam 代理规则覆盖)
    {
        group: "DIRECT",
        position: 1,
        rules: [
            // 私有网络流量置顶，优先直连
            "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
            "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
            "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
            "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
            "GEOIP,private,DIRECT,no-resolve",
            // === 进程规则 (Windows) ===
            "PROCESS-NAME,steam.exe", // Steam 主程序 -> 直连
            // === 暴力匹配所有 Steam 服务器域名 ===
            // 日志显示 cmp*.steamserver.net 走了代理导致降速
            // 使用 KEYWORD 强制将 steamserver.net 及其所有子域名拉回直连
            "DOMAIN-KEYWORD,steamserver",
            "DOMAIN-KEYWORD,steamcontent",
            // === Steam CN (ACL4SSR SteamCN.list) ===
            "DOMAIN,csgo.wmsj.cn",
            "DOMAIN,dl.steam.clngaa.com",
            "DOMAIN,dl.steam.ksyna.com",
            "DOMAIN,dota2.wmsj.cn",
            "DOMAIN,st.dl.bscstorage.net",
            "DOMAIN,st.dl.eccdnx.com",
            "DOMAIN,st.dl.pinyuncloud.com",
            "DOMAIN,steampipe.steamcontent.tnkjmec.com",
            "DOMAIN,steampowered.com.8686c.com",
            "DOMAIN,steamstatic.com.8686c.com",
            "DOMAIN,wmsjsteam.com",
            "DOMAIN,xz.pphimalayanrt.com",
            "DOMAIN-SUFFIX,cm.steampowered.com", // 连接管理器，直连可加快登录
            "DOMAIN-SUFFIX,steamchina.com",
            "DOMAIN-SUFFIX,steamcontent.com",    // 【关键】下载内容主要域名
            "DOMAIN-SUFFIX,steamusercontent.com", // 用户内容

            // === Steam Region Check (ACL4SSR) ===
            // 直连这些具体的节点域名，确保下载定位到国内 CDN
            // "DOMAIN,ext1-hkg1.steamserver.net",
            // "DOMAIN,ext2-hkg1.steamserver.net",
            // "DOMAIN,ext3-hkg1.steamserver.net",
            // "DOMAIN,ext4-hkg1.steamserver.net",
            // "DOMAIN,ext5-hkg1.steamserver.net",
            // "DOMAIN,ext6-hkg1.steamserver.net",
            // "DOMAIN,ext7-hkg1.steamserver.net",
            // "DOMAIN,ext1-tyo3.steamserver.net",
            // "DOMAIN,ext2-tyo3.steamserver.net",
            // "DOMAIN,ext3-tyo3.steamserver.net",
            // "DOMAIN,ext4-tyo3.steamserver.net",
            // "DOMAIN,ext1-sgp1.steamserver.net",
            // "DOMAIN,ext2-sgp1.steamserver.net",
            // "DOMAIN,ext3-sgp1.steamserver.net",
            // "DOMAIN,ext4-sgp1.steamserver.net",
            // "DOMAIN,ext1-lax1.steamserver.net",
            // "DOMAIN,ext2-lax1.steamserver.net",
        ]
    },

    // Steam 全球/商店/社区 走代理
    {
        group: "🎮 Steam",
        position: 1,
        rules: [
            // === Steam Global (ACL4SSR Steam.list) ===
            "DOMAIN,steambroadcast.akamaized.net",
            "DOMAIN,steamcommunity-a.akamaihd.net",
            "DOMAIN,steampipe.akamaized.net",
            "DOMAIN,steamstore-a.akamaihd.net",
            "DOMAIN,steamusercontent-a.akamaihd.net",
            "DOMAIN,steamuserimages-a.akamaihd.net",
            "DOMAIN-SUFFIX,fanatical.com",
            "DOMAIN-SUFFIX,humblebundle.com",
            "DOMAIN-SUFFIX,playartifact.com",
            "DOMAIN-SUFFIX,steam-chat.com",
            "DOMAIN-SUFFIX,steamcommunity.com", // 社区，必走代理
            "DOMAIN-SUFFIX,steamgames.com",
            "DOMAIN-SUFFIX,steampowered.com",   // 商店主域名
            // "DOMAIN-SUFFIX,steamserver.net",    // 全球服务器
            "DOMAIN-SUFFIX,steamstat.us",
            "DOMAIN-SUFFIX,steamstatic.com",
            "DOMAIN-SUFFIX,underlords.com",
            "DOMAIN-SUFFIX,valvesoftware.com",
            // Epic Games
            "DOMAIN-SUFFIX,epicgames.com",
            "DOMAIN-SUFFIX,epicgames.dev",
            "DOMAIN-SUFFIX,helpshift.com",
            "DOMAIN-SUFFIX,paragon.com",
            "DOMAIN-SUFFIX,unrealengine.com"
        ]
    },

    // 默认规则组
    {
        group: "default", // 使用默认分组
        position: 1,
        rules: [
            "DOMAIN-KEYWORD,codeforces",
            "DOMAIN-KEYWORD,github",
            "DOMAIN-KEYWORD,gitbook",
            "DOMAIN-KEYWORD,z-lib",
            "DOMAIN-KEYWORD,zlib",
            'DOMAIN-SUFFIX,bbc.com',
            'DOMAIN-SUFFIX,hellotalk.com',
            'DOMAIN-SUFFIX,counter.yadro.ru',
            'DOMAIN-SUFFIX,t.me',
            'DOMAIN-KEYWORD,discord',
            'DOMAIN-SUFFIX,githubusercontent.com',
            'DOMAIN-SUFFIX,mvnrepository.com',
            'DOMAIN-SUFFIX,greasyfork.org',
            // 部分机场
            'DOMAIN-SUFFIX,knjc.cfd',
            'DOMAIN-SUFFIX,xfltd.org',
            'DOMAIN-SUFFIX,llgjc1.com',
            'DOMAIN-SUFFIX,llg01.com',
            'DOMAIN-SUFFIX,xfltd.org',
            'DOMAIN-SUFFIX,良心云.com',
            'DOMAIN-SUFFIX,xn--9kqz23b19z.com',
            // Telegram规则
            'DOMAIN-KEYWORD,telegram',
            'PROCESS-NAME,Telegram.exe',
            'PROCESS-NAME,org.telegram.messenger',
            'DOMAIN-SUFFIX,tdesktop.com',
            'DOMAIN-SUFFIX,telegra.ph',
            'DOMAIN-SUFFIX,telesco.pe',
            'IP-CIDR,91.108.0.0/16,no-resolve',
            'IP-CIDR,95.161.64.0/20,no-resolve',
            'IP-CIDR,109.239.140.0/24,no-resolve',
            'IP-CIDR,149.154.160.0/20,no-resolve',
            'IP-CIDR6,2001:67c:4e8::/48,no-resolve',
            'IP-CIDR6,2001:b28:f23d::/48,no-resolve',
            'IP-CIDR6,2001:b28:f23f::/48,no-resolve',
            // Reddit
            'DOMAIN-SUFFIX,redditmedia.com',
            'DOMAIN-SUFFIX,redd.it',
            'DOMAIN-SUFFIX,reddit.com',
            'DOMAIN-SUFFIX,redditstatic.com',
            // Twitter
            'DOMAIN-KEYWORD,twitter',
            'DOMAIN-SUFFIX,periscope.tv',
            'DOMAIN-SUFFIX,pscp.tv',
            'DOMAIN-SUFFIX,t.co',
            'DOMAIN-SUFFIX,twimg.co',
            'DOMAIN-SUFFIX,twimg.com',
            'DOMAIN-SUFFIX,twimg.org',
            'DOMAIN-SUFFIX,twitpic.com',
            'DOMAIN-SUFFIX,twitter.com',
            'DOMAIN-SUFFIX,twitter.jp',
            'DOMAIN-SUFFIX,vine.co',
            'DOMAIN-SUFFIX,x.com',
            // Pixiv
            'DOMAIN-SUFFIX,fanbox.cc',
            'DOMAIN-SUFFIX,pixiv.net',
            'DOMAIN-SUFFIX,pximg.net',
        ]
    },

    // OpenAI    
    {
        group: "🤖 OpenAI",
        position: 1,
        rules: [
            // Cluade AI 也放在这里了，用同一个分组稳定下来
            'DOMAIN-SUFFIX,anthropic.com',
            'DOMAIN-SUFFIX,claude.ai',
            'DOMAIN-SUFFIX,claude.com',
            // OpenAI
            "DOMAIN-KEYWORD,openai",
            "DOMAIN-SUFFIX,auth0.com",
            "DOMAIN-SUFFIX,challenges.cloudflare.com",
            "DOMAIN-SUFFIX,chatgpt.com",
            "DOMAIN-SUFFIX,client-api.arkoselabs.com",
            "DOMAIN-SUFFIX,events.statsigapi.net",
            "DOMAIN-SUFFIX,featuregates.org",
            "DOMAIN-SUFFIX,identrust.com",
            "DOMAIN-SUFFIX,intercom.io",
            "DOMAIN-SUFFIX,intercomcdn.com",
            "DOMAIN-SUFFIX,oaistatic.com",
            "DOMAIN-SUFFIX,oaiusercontent.com",
            "DOMAIN-SUFFIX,openai.com",
            "DOMAIN-SUFFIX,openaiapi-site.azureedge.net",
            "DOMAIN-SUFFIX,sentry.io",
            "DOMAIN-SUFFIX,stripe.com"
        ]
    },
    // 【特例】Bing 中国 直连
    {
        group: "DIRECT",
        position: 1,
        rules: [
            "DOMAIN-SUFFIX,cn.bing.com",
        ]
    },
    // Bing 国际
    {
        group: "🟦 Bing", 
        position: 1,
        rules: [
            // 这些规则从 Microsoft 组里剥离出来
            // "DOMAIN-KEYWORD,bing",
            "DOMAIN-SUFFIX,bing.com",
            "DOMAIN-SUFFIX,bingapis.com",
            "DOMAIN-SUFFIX,bing.net",
            // "DOMAIN-SUFFIX,bat.bing.com", // 广告统计，如果不喜欢可以删掉让它走漏网之鱼
        ]
    },
    {
        group: "🍎 Microsoft",
        position: 1,
        rules: [
            "DOMAIN-KEYWORD,1drv",
            "DOMAIN-KEYWORD,microsoft",
            "DOMAIN-SUFFIX,aadrm.com",
            "DOMAIN-SUFFIX,acompli.com",
            "DOMAIN-SUFFIX,acompli.net",
            "DOMAIN-SUFFIX,aka.ms",
            "DOMAIN-SUFFIX,akadns.net",
            "DOMAIN-SUFFIX,aspnetcdn.com",
            "DOMAIN-SUFFIX,assets-yammer.com",
            "DOMAIN-SUFFIX,azure.com",
            "DOMAIN-SUFFIX,azure.net",
            "DOMAIN-SUFFIX,azureedge.net",
            "DOMAIN-SUFFIX,azureiotcentral.com",
            "DOMAIN-SUFFIX,azurerms.com",
            "DOMAIN-SUFFIX,cloudapp.net",
            "DOMAIN-SUFFIX,cloudappsecurity.com",
            "DOMAIN-SUFFIX,edgesuite.net",
            "DOMAIN-SUFFIX,gfx.ms",
            "DOMAIN-SUFFIX,hotmail.com",
            "DOMAIN-SUFFIX,live.com",
            "DOMAIN-SUFFIX,live.net",
            "DOMAIN-SUFFIX,lync.com",
            "DOMAIN-SUFFIX,msappproxy.net",
            "DOMAIN-SUFFIX,msauth.net",
            "DOMAIN-SUFFIX,msauthimages.net",
            "DOMAIN-SUFFIX,msecnd.net",
            "DOMAIN-SUFFIX,msedge.net",
            "DOMAIN-SUFFIX,msft.net",
            "DOMAIN-SUFFIX,msftauth.net",
            "DOMAIN-SUFFIX,msftauthimages.net",
            "DOMAIN-SUFFIX,msftidentity.com",
            "DOMAIN-SUFFIX,msidentity.com",
            "DOMAIN-SUFFIX,msn.cn",
            "DOMAIN-SUFFIX,msn.com",
            "DOMAIN-SUFFIX,msocdn.com",
            "DOMAIN-SUFFIX,msocsp.com",
            "DOMAIN-SUFFIX,mstea.ms",
            "DOMAIN-SUFFIX,o365weve.com",
            "DOMAIN-SUFFIX,oaspapps.com",
            "DOMAIN-SUFFIX,office.com",
            "DOMAIN-SUFFIX,office.net",
            "DOMAIN-SUFFIX,office365.com",
            "DOMAIN-SUFFIX,officeppe.net",
            "DOMAIN-SUFFIX,omniroot.com",
            "DOMAIN-SUFFIX,onedrive.com",
            "DOMAIN-SUFFIX,onenote.com",
            "DOMAIN-SUFFIX,onenote.net",
            "DOMAIN-SUFFIX,onestore.ms",
            "DOMAIN-SUFFIX,outlook.com",
            "DOMAIN-SUFFIX,outlook.live.com",
            "DOMAIN-SUFFIX,outlookmobile.com",
            "DOMAIN-SUFFIX,phonefactor.net",
            "DOMAIN-SUFFIX,public-trust.com",
            "DOMAIN-SUFFIX,sfbassets.com",
            "DOMAIN-SUFFIX,sfx.ms",
            "DOMAIN-SUFFIX,sharepoint.com",
            "DOMAIN-SUFFIX,sharepointonline.com",
            "DOMAIN-SUFFIX,skype.com",
            "DOMAIN-SUFFIX,skypeassets.com",
            "DOMAIN-SUFFIX,skypeforbusiness.com",
            "DOMAIN-SUFFIX,staffhub.ms",
            "DOMAIN-SUFFIX,svc.ms",
            "DOMAIN-SUFFIX,sway-cdn.com",
            "DOMAIN-SUFFIX,sway-extensions.com",
            "DOMAIN-SUFFIX,sway.com",
            "DOMAIN-SUFFIX,trafficmanager.net",
            "DOMAIN-SUFFIX,uservoice.com",
            "DOMAIN-SUFFIX,virtualearth.net",
            "DOMAIN-SUFFIX,visualstudio.com",
            "DOMAIN-SUFFIX,windows-ppe.net",
            "DOMAIN-SUFFIX,windows.com",
            "DOMAIN-SUFFIX,windows.net",
            "DOMAIN-SUFFIX,windowsazure.com",
            "DOMAIN-SUFFIX,windowsupdate.com",
            "DOMAIN-SUFFIX,wunderlist.com",
            "DOMAIN-SUFFIX,yammer.com",
            "DOMAIN-SUFFIX,yammerusercontent.com"
        ]
    },
    {
        group: "🔍 Google",
        position: 1,
        rules: [
            // Gemini & AI
            'GEOSITE,google',
            'DOMAIN-KEYWORD,colab',
            'DOMAIN-KEYWORD,developerprofiles',
            'DOMAIN-KEYWORD,generativelanguage',
            'DOMAIN,ai.google.dev',
            'DOMAIN,alkalimakersuite-pa.clients6.google.com',
            'DOMAIN,makersuite.google.com',
            'DOMAIN-SUFFIX,bard.google.com',
            'DOMAIN-SUFFIX,deepmind.com',
            'DOMAIN-SUFFIX,deepmind.google',
            'DOMAIN-SUFFIX,gemini.google.com',
            'DOMAIN-SUFFIX,generativeai.google',
            'DOMAIN-SUFFIX,proactivebackend-pa.googleapis.com',
            'DOMAIN-SUFFIX,apis.google.com',
            // YouTube
            "DOMAIN-KEYWORD,youtube",
            "DOMAIN-SUFFIX,googlevideo.com",
            "DOMAIN-SUFFIX,youtube.com",
            "DOMAIN-SUFFIX,ytimg.com",
            // Google General
            "DOMAIN-KEYWORD,google",
            "DOMAIN-SUFFIX,google.com",
            "DOMAIN-SUFFIX,googleapis.com",
            "DOMAIN-SUFFIX,gstatic.com",
            "DOMAIN-SUFFIX,googleusercontent.com",
            "DOMAIN-SUFFIX,gvt1.com",
        ]
    },
    // =============== 区域二：兜底规则 (position: -1) ===============
    // 逻辑：正序追加。写在上面的先追加，写在下面的沉底。
    // 国内流量兜底 -> 直连 (在国外代理之前)
    {
        group: "DIRECT",
        position: -1,
        rules: [
            "GEOSITE,cn",
            "GEOIP,cn"
        ]
    },

    // 国外流量兜底 -> 走代理
    {
        group: "default",
        position: -1,
        rules: [
            "GEOSITE,geolocation-!cn"
        ]
    },
    // 最终漏网之鱼 (必须在最后)
    {
        group: "🐟 漏网之鱼",
        position: -1,
        rules: ["MATCH"]
    }
];

// 代理分组配置
const proxyGroups = [
    // Steam游戏分组
    {
        name: "🎮 Steam",
        position: -1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["节点选择","DIRECT", "自动选择"],
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/steam.svg"
        }
    },

    // OpenAI分组
    {
        name: "🤖 OpenAI",
        position: -1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["节点选择", "自动选择"],
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/chatgpt.svg"
        }
    },

    // Microsoft分组
    {
        name: "🍎 Microsoft",
        position: -1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["节点选择", "DIRECT", "自动选择"],
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/microsoft.svg"
        }
    },

    // Bing 独立分组：默认直连，需要时手动切代理
    {
        name: "🟦 Bing",
        position: -1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["节点选择", "DIRECT", "自动选择"], // <--- 默认直连
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/bing.svg"
        }
    },

    // Google 专用分组 
    {
        name: "🔍 Google",
        position: -1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["节点选择", "自动选择"],
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/google.svg"
        }
    },

    // 漏网之鱼分组
    {
        name: "🐟 漏网之鱼",
        position: 1,
        options: {
            type: "select",
            "include-all": true,
            proxies: ["DIRECT", "节点选择", "自动选择"],
            icon: "https://fastly.jsdelivr.net/gh/clash-verge-rev/clash-verge-rev.github.io@main/docs/assets/icons/fish.svg"
        }
    }
];

// ===================== 工具函数 =====================
/**
* 添加代理分组
* @param {Object} config - 配置对象
* @param {Object} groupConfig - 分组配置
* @param {string} defaultProxyGroup - 默认代理组名称
*/
function addProxyGroup(config, groupConfig, defaultProxyGroup) {
    const { name, position, options } = groupConfig;

    // 订阅可能没有 proxy-groups，先兜底成数组
    if (!config['proxy-groups']) config['proxy-groups'] = [];

    // 检查是否已存在同名分组
    const exists = config['proxy-groups'].some(g => g.name === name);
    if (exists) {
        console.log(`分组 ${name} 已存在，跳过添加`);
        return;
    }

    // 创建新分组
    const newGroup = {
        name,
        type: "select",
        interval: 300,
        timeout: 3000,
        url: "https://www.google.com/generate_204",
        lazy: true,
        "max-failed-times": 3,
        hidden: false,
        ...options
    };

    // 替换代理组名称中的占位符
    if (newGroup.proxies) {
        newGroup.proxies = newGroup.proxies.map(proxy => {
            // 替换所有出现的 "节点选择" 为实际默认代理组名称
            return proxy === "节点选择" ? defaultProxyGroup : proxy;
        });
    }


    // 添加到分组列表
    if (position === 1) {
        config['proxy-groups'].unshift(newGroup);
    } else {
        config['proxy-groups'].push(newGroup);
    }

    console.log(`成功添加代理分组[${name}]`);
}

/**
* 添加路由规则（带智能去重）
* @param {Object} config - 配置对象
* @param {Array} newRules - 新规则数组
* @param {string} groupName - 目标分组名称
* @param {number} position - 添加位置 (1:开头, -1:结尾)
* 
* 去重逻辑：删除原有相同核心的规则，添加新规则
*/
function addRules(config, newRules, groupName, position) {
    // 确保规则数组存在
    if (!config.rules) config.rules = [];

    // 去重函数：提取规则核心部分进行比较
    const getRuleCore = rule => {
        const parts = rule.split(',');

        // 特殊处理MATCH规则：MATCH就是规则核心
        if (parts[0] === "MATCH") {
            return "MATCH";
        }

        // 保留类型、参数和选项（排除分组和no-resolve）
        return parts.slice(0, parts.length - (parts[parts.length - 1] === "no-resolve" ? 2 : 1)).join(',');
    };

    // 处理新规则
    const BUILTIN = ["DIRECT", "REJECT", "REJECT-DROP", "PASS"];
    const processedRules = newRules.map(rule => {
        const parts = rule.split(',');

        // 已显式写出目标策略（如 IP-CIDR,x,DIRECT,no-resolve）时不再重复插入
        if (parts.length >= 3 && (parts[2] === groupName || BUILTIN.indexOf(parts[2]) !== -1)) {
            return parts.join(',');
        }

        // 添加分组到规则
        if (parts.length >= 3) {
            parts.splice(2, 0, groupName);
        } else {
            parts.push(groupName);
        }

        return parts.join(',');
    });

    // 获取所有新规则的核心部分
    const newRuleCores = new Set(processedRules.map(getRuleCore));

    // 从配置中删除所有与新规则核心相同的现有规则
    const filteredExistingRules = config.rules.filter(rule => {
        const core = getRuleCore(rule);
        const shouldRemove = newRuleCores.has(core);
        if (shouldRemove) {
            console.log(`删除已存在的规则: ${core}`);
        }
        return !shouldRemove;
    });

    // 添加新规则到指定位置
    if (position === 1) {
        config.rules = [...processedRules, ...filteredExistingRules];
    } else {
        config.rules = [...filteredExistingRules, ...processedRules];
    }

    console.log(`添加了 ${processedRules.length} 条规则到[${groupName}]`);
}

// 去广告规则注入
const injectAdsRule = (config) => {
  const adRuleProviders = {
    "AWAvenue-Ads-Rule": {
      type: "http",
      behavior: "domain",
      format: "yaml",
      url: "https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Clash.yaml",
      interval: 86400,
      path: "./rule_providers/AWAvenue-Ads-Rule.yaml"
    }
  };

  config["rule-providers"] = {
    ...(config["rule-providers"] || {}),
    ...adRuleProviders
  };

  config.rules.unshift("RULE-SET,AWAvenue-Ads-Rule,REJECT");
  return config;
};

// 自定义路由与节点分组注入
const injectCustomRouting = (config, profileName) => {
    // 检查配置有效性
    if (!config.proxies && !config["proxy-providers"]) {
        throw new Error("无有效节点");
    }
    console.log(`配置名称为: ${profileName}`);

    // 自动识别默认代理组
    let defaultProxyGroup = "节点选择";
    const firstValidGroup = config['proxy-groups']?.find(group =>
        group.name !== "DIRECT" && group.name !== "REJECT" && group.name !== "漏网之鱼");

    if (firstValidGroup) {
        defaultProxyGroup = firstValidGroup.name;
        console.log(`自动识别默认代理组为: ${defaultProxyGroup}`);
    } else {
        console.warn(`未找到有效的默认代理组，使用默认值: ${defaultProxyGroup}`);
    }

    // 添加代理分组
    proxyGroups.forEach(groupConfig => {
        addProxyGroup(config, groupConfig, defaultProxyGroup);
    });

    // 处理头部插入规则 (倒序处理)
    ruleSets
        .filter(rs => rs.position === 1)
        .reverse()
        .forEach(ruleSet => {
            const groupName = ruleSet.group === "default" ? defaultProxyGroup : ruleSet.group;
            addRules(config, ruleSet.rules, groupName, ruleSet.position);
        });

    // 处理尾部追加规则 (正序处理)
    ruleSets
        .filter(rs => rs.position !== 1)
        .forEach(ruleSet => {
            const groupName = ruleSet.group === "default" ? defaultProxyGroup : ruleSet.group;
            addRules(config, ruleSet.rules, groupName, ruleSet.position);
        });

    return config;
};

// 主函数
function main(config, profileName) {
    // 任一模块抛错都会让整份配置失效，兜底返回原配置
    try {
        // 按顺序应用各个处理模块（流水线模式）
        config = injectCustomRouting(config, profileName);
        config = injectAdsRule(config);
    } catch (e) {
        console.log(`自定义路由脚本执行失败，已跳过: ${e}`);
    }

    return config;
}