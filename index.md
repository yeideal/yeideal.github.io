## 给我留言

留言只会进入我的收件箱，不会在网站公开。回复后，可用同一浏览器回来查看（凭证有效 30 天，不会发邮件）。

<form id="personal-contact-form">
  <label for="personal-contact-name">称呼（选填）</label><br>
  <input id="personal-contact-name" name="name" maxlength="60" autocomplete="nickname"><br>
  <label for="personal-contact-message">留言</label><br>
  <textarea id="personal-contact-message" name="message" rows="4" maxlength="2400" required></textarea><br>
  <div hidden><input name="website" tabindex="-1" autocomplete="off"></div>
  <button type="submit">发送留言</button>
  <button type="button" id="personal-contact-read">查看回复</button>
</form>
<p id="personal-contact-status" role="status" aria-live="polite"></p>
<ol id="personal-contact-replies"></ol>

<script>
(() => {
  const api = 'https://xapis.duckdns.org:88/personal/v1';
  const key = 'yeideal.website-message.receipt.v1';
  const form = document.getElementById('personal-contact-form');
  const status = document.getElementById('personal-contact-status');
  const replies = document.getElementById('personal-contact-replies');
  const submit = form.querySelector('[type="submit"]');
  const read = document.getElementById('personal-contact-read');
  let receipt = '';
  try { receipt = localStorage.getItem(key) || ''; } catch {}
  if (receipt) status.textContent = '这台设备保存过留言，可点「查看回复」。';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (receipt && !window.confirm('新留言会替换此浏览器保存的查看凭证；之前的留言仍在客服后台。继续吗？')) return;
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = '正在发送…';
    const fields = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch(api + '/messages', {
        method: 'POST', credentials: 'omit',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(fields)
      });
      if (!response.ok) throw new Error('request');
      const result = await response.json();
      if (result.accepted !== true || typeof result.receipt !== 'string') throw new Error('receipt');
      receipt = result.receipt;
      replies.replaceChildren();
      let saved = false;
      try { localStorage.setItem(key, receipt); saved = true; } catch {}
      form.reset();
      status.textContent = saved ? '留言已收到。之后可用这台设备查看回复。' : '留言已收到。浏览器未保存凭证，请先不要关闭此页。';
    } catch {
      status.textContent = '暂未收到送达确认。请稍后再试，刚输入的留言还在。';
    } finally { submit.disabled = false; }
  });
  read.addEventListener('click', async () => {
    if (!receipt) { status.textContent = '这台设备没有可查看的留言。'; return; }
    read.disabled = true;
    status.textContent = '正在查看…';
    try {
      const response = await fetch(api + '/replies', {
        credentials: 'omit', cache:'no-store', headers: {Authorization:'Bearer ' + receipt}
      });
      if (!response.ok) throw new Error(response.status === 403 ? 'expired' : 'request');
      const result = await response.json();
      if (!Array.isArray(result.messages)) throw new Error('format');
      const items = result.messages.filter(item => item && item.from === 'staff' && typeof item.text === 'string');
      replies.replaceChildren(...items.map(item => {
        const li = document.createElement('li');
        li.textContent = item.text;
        li.style.whiteSpace = 'pre-wrap';
        return li;
      }));
      status.textContent = items.length ? '已收到回复。' : '暂时没有回复，之后可以回来查看。';
    } catch (err) {
      status.textContent = err.message === 'expired' ? '这个留言的查看凭证已失效。' : '暂时无法查看回复，请稍后再试。';
    } finally { read.disabled = false; }
  });
})();
</script>


## Welcome to GitHub Pages

You can use the [editor on GitHub](https://github.com/yeideal/yeideal.github.io/edit/main/index.md) to maintain and preview the content for your website in Markdown files.

Whenever you commit to this repository, GitHub Pages will run [Jekyll](https://jekyllrb.com/) to rebuild the pages in your site, from the content in your Markdown files.

### Markdown

Markdown is a lightweight and easy-to-use syntax for styling your writing. It includes conventions for

```markdown
Syntax highlighted code block

# Header 1
## Header 2
### Header 3

- Bulleted
- List

1. Numbered
2. List

**Bold** and _Italic_ and `Code` text

[Link](url) and ![Image](src)
```

For more details see [Basic writing and formatting syntax](https://docs.github.com/en/github/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).

### Jekyll Themes

Your Pages site will use the layout and styles from the Jekyll theme you have selected in your [repository settings](https://github.com/yeideal/yeideal.github.io/settings/pages). The name of this theme is saved in the Jekyll `_config.yml` configuration file.

### Support or Contact

Having trouble with Pages? Check out our [documentation](https://docs.github.com/categories/github-pages-basics/) or [contact support](https://support.github.com/contact) and we’ll help you sort it out.
