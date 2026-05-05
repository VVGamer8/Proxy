import express from 'express';
import { createServer } from 'node:http';
import { uvPath } from '@titaniumnetwork-dev/ultraviolet';
import path from 'node:path';

const app = express();
const server = createServer(app);

// Serve your HTML files from a "public" folder
app.use(express.static(path.join(process.cwd(), 'public')));
// Connect the Ultraviolet proxy engine
app.use('/uv/', express.static(uvPath));

const port = process.env.PORT || 8080;
server.listen(port, () => console.log(`Proxy running on port ${port}`));
