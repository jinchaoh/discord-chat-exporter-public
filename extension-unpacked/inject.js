function getToken() {
    if (localStorage.token) {
        console.log('found token in local storage');
        return localStorage.token.replace(/"/g, "");
    } else {
        console.log('not found token in local storage');
        return document.body.getAttribute('data-token');
    }
}


function getChannelIcon() {
    let iconUrl = document.URL
    var regex = "";
    if (iconUrl?.includes('threads')) {
        regex = "^https://discord.com/channels/([0-9]+)/[0-9]+/threads/([0-9]+).*";
    } else {
        regex = "^https://discord.com/channels/(@me|[0-9]+)/([0-9]+).*";
    }

    var serverId = "";
    var channelId = "";

    const matches = iconUrl.match(regex);
    if (matches) {
        serverId = matches[1];
        channelId = matches[2];
    }

    let body = document.body.outerHTML;
    let baseUrl = 'https://cdn.discordapp.com/icons/869237470565392384/';
    let regexp = new RegExp(`<img[^>]*src=["'](https://cdn.discordapp.com/icons/${serverId}/[^"']+)["'][^>]*>`, 'i');
    let match = body.match(regexp);
    if (match) {
        let src = match[1];
        return src;
    } else {
        console.log('No match found.');
    }
}

var result = {
    "token": getToken(),
    "iconUrl": getChannelIcon()
}

result