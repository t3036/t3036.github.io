// PostToolUse(Write): khi một trang bài học HTML được tạo/ghi, nhắc Claude cho agent hoc-sinh-tester thử nghiệm.
let s = '';
process.stdin.on('data', d => (s += d)).on('end', () => {
  const f = (JSON.parse(s).tool_input?.file_path || '').replace(/\\/g, '/');
  if (!/\/lessons\/.+\.html$/i.test(f)) return;
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PostToolUse',
      additionalContext: `Trang bài học vừa được ghi: ${f}. Khi đã làm xong bài này (không phải sau mỗi lần ghi), hãy gọi agent "hoc-sinh-tester" với đường dẫn file để học sinh thử nghiệm, rồi báo kết quả cho người dùng và sửa các lỗi nó tìm ra.`
    }
  }));
});
