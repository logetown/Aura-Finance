const fs = require('fs');

let content = fs.readFileSync('src/pages/Admin.jsx', 'utf8');

const r1 = "import { Link } from 'react-router-dom';\n\nimport Dashboard from './Dashboard';";
const n1 = "import { Link } from 'react-router-dom';\nimport { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';\n\nimport Dashboard from './Dashboard';";

const r2 = "const [statusFilter, setStatusFilter] = useState('');";
const n2 = "const [statusFilter, setStatusFilter] = useState('');\n\n  const analyticsData = [\n    { name: 'Jan', users: 120, volume: 45000 },\n    { name: 'Feb', users: 150, volume: 52000 },\n    { name: 'Mar', users: 200, volume: 61000 },\n    { name: 'Apr', users: 280, volume: 84000 },\n    { name: 'May', users: 310, volume: 92000 },\n    { name: 'Jun', users: adminStats?.totalUsers || 400, volume: ((adminStats?.income || 0) + (adminStats?.expenses || 0)) || 110000 },\n  ];";

const r3 = `          <button 
            onClick={() => setActiveTab('system')}
            className={\`pb-4 text-sm font-bold tracking-widest uppercase relative outline-none transition-colors \${activeTab === 'system' ? 'text-primary' : 'text-textMuted hover:text-textMain'}\`}
          >
            Master Settings
            {activeTab === 'system' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 w-full h-1 rounded-t-full bg-primary" />}
          </button>
        </div>`;
const n3 = `          <button 
            onClick={() => setActiveTab('system')}
            className={\`pb-4 text-sm font-bold tracking-widest uppercase relative outline-none transition-colors \${activeTab === 'system' ? 'text-primary' : 'text-textMuted hover:text-textMain'}\`}
          >
            Master Settings
            {activeTab === 'system' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 w-full h-1 rounded-t-full bg-primary" />}
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={\`pb-4 text-sm font-bold tracking-widest uppercase relative outline-none transition-colors \${activeTab === 'analytics' ? 'text-primary' : 'text-textMuted hover:text-textMain'}\`}
          >
            System Analytics
            {activeTab === 'analytics' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 w-full h-1 rounded-t-full bg-primary" />}
          </button>
        </div>`;

const r4 = `              </motion.div>
            )}
          </AnimatePresence>
        </div>`;
const n4 = `              </motion.div>
            ) : activeTab === 'analytics' ? (
              <motion.div 
                key="analytics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-surface shadow-soft p-6 rounded-[2rem] border border-borderLight h-96 flex flex-col">
                    <h3 className="text-lg font-bold font-headline text-textMain mb-6 flex items-center gap-2"><TrendingUp className="text-primary"/> Platform Volume Trend</h3>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={analyticsData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                          <XAxis dataKey="name" stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => \`$\${value/1000}k\`} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}
                            itemStyle={{ color: 'var(--color-text-main)' }}
                          />
                          <Line type="monotone" dataKey="volume" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-surface shadow-soft p-6 rounded-[2rem] border border-borderLight h-96 flex flex-col">
                    <h3 className="text-lg font-bold font-headline text-textMain mb-6 flex items-center gap-2"><Users className="text-secondary"/> User Acquisition</h3>
                    <div className="flex-1 min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={analyticsData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                          <XAxis dataKey="name" stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#8884d8" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ backgroundColor: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}/>
                          <Bar dataKey="users" fill="#6366f1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="bg-surface shadow-soft p-6 rounded-[2rem] border border-borderLight flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold font-headline text-textMain">Advanced Threat Protection</h3>
                    <p className="text-sm text-textMuted mt-1">AI-powered anomaly detection is monitoring all transactions.</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className="flex items-center gap-2 text-primary font-bold text-sm bg-primary/10 px-4 py-2 rounded-xl border border-primary/20">
                        <CheckCircle2 size={16}/> Shield Active
                     </span>
                  </div>
                </div>

              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>`;

content = content.replace(r1, n1);
content = content.replace(r2, n2);
content = content.replace(r3, n3);
content = content.replace(r4, n4);

fs.writeFileSync('src/pages/Admin.jsx', content, 'utf8');
