// 这个文件是网页的“大脑”，负责连接数据库
export async function onRequestGet(context) {
  // 当网页打开时，从数据库读取题目
  const data = await context.env.GRAMMAR_DB.get("my_questions");
  return new Response(data || "[]", {
    headers: { "Content-Type": "application/json" }
  });
}

export async function onRequestPost(context) {
  // 当老师点击保存时，把新题目存进数据库
  try {
    const questions = await context.request.json();
    await context.env.GRAMMAR_DB.put("my_questions", JSON.stringify(questions));
    return new Response("保存成功！", { status: 200 });
  } catch (e) {
    return new Response("保存失败：" + e.message, { status: 500 });
  }
}
