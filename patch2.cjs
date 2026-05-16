const fs = require('fs');
let lines = fs.readFileSync('src/pages/Admin.jsx', 'utf8').split('\n');
let out = [];

for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (line.includes("onClick={() => setActiveTab('system')}")) {
        out.push(line);
        i++;
        while (i < lines.length && !lines[i].includes("        </div>")) {
            out.push(lines[i]);
            i++;
        }
        if (i < lines.length) {
            out.push(lines[i]);
            out.push("          <button ");
            out.push("            onClick={() => setActiveTab('analytics')}");
            out.push("            className={`pb-4 text-sm font-bold tracking-widest uppercase relative outline-none transition-colors ${activeTab === 'analytics' ? 'text-primary' : 'text-textMuted hover:text-textMain'}`}");
            out.push("          >");
            out.push("            System Analytics");
            out.push("            {activeTab === 'analytics' && <motion.div layoutId=\"tab-indicator\" className=\"absolute bottom-0 left-0 w-full h-1 rounded-t-full bg-primary\" />}");
            out.push("          </button>");
            out.push("        </div>");
            continue; // skip pushing original again since we handled it
        }
    }

    if (line.includes("</AnimatePresence>")) {
        if (out.length >= 2 && out[out.length-1].includes(")}")) {
            out.pop();
            out.push("            ) : activeTab === 'analytics' ? (");
            out.push("              <motion.div ");
            out.push("                key=\"analytics\"");
            out.push("                initial={{ opacity: 0, y: 10 }}");
            out.push("                animate={{ opacity: 1, y: 0 }}");
            out.push("                exit={{ opacity: 0, y: -10 }}");
            out.push("                className=\"space-y-8\"");
            out.push("              >");
            out.push("                <div className=\"grid grid-cols-1 lg:grid-cols-2 gap-8\">");
            out.push("                  <div className=\"bg-surface shadow-soft p-6 rounded-[2rem] border border-borderLight h-96 flex flex-col\">");
            out.push("                    <h3 className=\"text-lg font-bold font-headline text-textMain mb-6 flex items-center gap-2\"><TrendingUp className=\"text-primary\"/> Platform Volume Trend</h3>");
            out.push("                    <div className=\"flex-1 min-h-0\">");
            out.push("                      <ResponsiveContainer width=\"100%\" height=\"100%\">");
            out.push("                        <LineChart data={analyticsData}>");
            out.push("                          <CartesianGrid strokeDasharray=\"3 3\" stroke=\"var(--color-border)\" vertical={false} />");
            out.push("                          <XAxis dataKey=\"name\" stroke=\"#8884d8\" fontSize={12} tickLine={false} axisLine={false} />");
            out.push("                          <YAxis stroke=\"#8884d8\" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />");
            out.push("                          <Tooltip ");
            out.push("                            contentStyle={{ backgroundColor: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}");
            out.push("                            itemStyle={{ color: 'var(--color-text-main)' }}");
            out.push("                          />");
            out.push("                          <Line type=\"monotone\" dataKey=\"volume\" stroke=\"#10b981\" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />");
            out.push("                        </LineChart>");
            out.push("                      </ResponsiveContainer>");
            out.push("                    </div>");
            out.push("                  </div>");
            out.push("                  <div className=\"bg-surface shadow-soft p-6 rounded-[2rem] border border-borderLight h-96 flex flex-col\">");
            out.push("                    <h3 className=\"text-lg font-bold font-headline text-textMain mb-6 flex items-center gap-2\"><Users className=\"text-secondary\"/> User Acquisition</h3>");
            out.push("                    <div className=\"flex-1 min-h-0\">");
            out.push("                      <ResponsiveContainer width=\"100%\" height=\"100%\">");
            out.push("                        <BarChart data={analyticsData}>");
            out.push("                          <CartesianGrid strokeDasharray=\"3 3\" stroke=\"var(--color-border)\" vertical={false} />");
            out.push("                          <XAxis dataKey=\"name\" stroke=\"#8884d8\" fontSize={12} tickLine={false} axisLine={false} />");
            out.push("                          <YAxis stroke=\"#8884d8\" fontSize={12} tickLine={false} axisLine={false} />");
            out.push("                          <Tooltip contentStyle={{ backgroundColor: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}/>");
            out.push("                          <Bar dataKey=\"users\" fill=\"#6366f1\" radius={[8, 8, 0, 0]} />");
            out.push("                        </BarChart>");
            out.push("                      </ResponsiveContainer>");
            out.push("                    </div>");
            out.push("                  </div>");
            out.push("                </div>");
            out.push("              </motion.div>");
            out.push("            ) : null}");
        }
    }
    
    out.push(line);
}

fs.writeFileSync('src/pages/Admin.jsx', out.join('\n'), 'utf8');
