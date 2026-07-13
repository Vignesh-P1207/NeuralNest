import React, { useEffect, useRef, useState, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import axios from 'axios';

export default function GraphMap({ refreshTrigger }) {
  const fgRef = useRef();
  const [data, setData] = useState({ nodes: [], links: [] });
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: 300 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: 300 });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:3001/api/graph');
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [refreshTrigger]);

  useEffect(() => {
    if (fgRef.current) {
      const chargeForce = fgRef.current.d3Force('charge');
      const linkForce = fgRef.current.d3Force('link');
      if (chargeForce) chargeForce.strength(-300);
      if (linkForce) linkForce.distance(80);
    }
  }, [data]);

  const drawHexagon = (ctx, x, y, size, color, fill) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - (Math.PI / 6);
      const px = x + size * Math.cos(angle);
      const py = y + size * Math.sin(angle);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  const latestNodeId = React.useMemo(() => {
    let latest = null;
    let maxTime = 0;
    data.nodes.forEach(n => {
      if (n.label === 'MoodEvent' && n.properties?.timestamp) {
        const t = new Date(n.properties.timestamp).getTime();
        if (t > maxTime) {
          maxTime = t;
          latest = n.id;
        }
      }
    });
    return latest;
  }, [data]);

  const paintNode = useCallback((node, ctx, globalScale) => {
    const isYou = node.id === 'user_1';
    const isLatest = node.id === latestNodeId;
    
    if (isYou) {
      // Draw outer pulsing ring (simulated with fixed outer ring here due to canvas limits, actual animation needs custom render loop)
      ctx.beginPath();
      ctx.arc(node.x, node.y, 16, 0, 2 * Math.PI, false);
      ctx.strokeStyle = 'rgba(201, 162, 77, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      drawHexagon(ctx, node.x, node.y, 8, '#2EE6D6', 'rgba(46, 230, 214, 0.12)');
      
      const label = 'YOU';
      const fontSize = 10 / globalScale;
      ctx.font = `${fontSize}px "Space Mono"`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#2EE6D6';
      ctx.fillText(label, node.x, node.y + 16);
    } else {
      ctx.beginPath();
      ctx.arc(node.x, node.y, isLatest ? 6 : 4, 0, 2 * Math.PI, false);
      ctx.fillStyle = node.color || '#3A2E5C';
      ctx.fill();
      ctx.strokeStyle = isLatest ? '#FFFFFF' : (node.color || '#3A2E5C');
      ctx.lineWidth = isLatest ? 1.5 : 1;
      ctx.stroke();

      // Labels
      const label = node.properties?.name || node.properties?.label || node.properties?.emotion || '';
      const fontSize = 8 / globalScale;
      ctx.font = `${fontSize}px "Space Mono"`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = node.color || '#6B5FB0';
      ctx.fillText(label.toUpperCase(), node.x, node.y + 12);
    }
  }, [latestNodeId]);

  return (
    <div className="relative w-full h-[300px] flex items-center justify-center my-4 overflow-hidden z-10">
      <ForceGraph2D
        ref={fgRef}
        width={dimensions.width - 32} // Padding
        height={300}
        graphData={data}
        nodeLabel=""
        nodeCanvasObject={paintNode}
        linkColor={link => {
          if (link.type === 'CONFLICTS_WITH') return '#E94BD4'; // Magenta for conflict
          if (link.isLatest) return '#2EE6D6'; // Highlight path in cyan
          if (link.source.id === 'user_1' || link.target.id === 'user_1') return 'rgba(46, 230, 214, 0.3)';
          if (link.target && link.target.color === '#E94BD4') return 'rgba(233, 75, 212, 0.3)';
          return '#3A2E5C';
        }}
        linkLineDash={link => link.type === 'CONFLICTS_WITH' ? [4, 4] : null}
        linkWidth={link => link.isLatest || link.type === 'CONFLICTS_WITH' ? 2 : 1}
        linkDirectionalParticles={link => link.isLatest ? 3 : link.type === 'CONFLICTS_WITH' ? 2 : 0}
        linkDirectionalParticleWidth={2}
        linkDirectionalParticleColor={() => '#E94BD4'}
        linkDirectionalParticleSpeed={0.008}
        backgroundColor="transparent"
        d3AlphaDecay={0.01}
        d3VelocityDecay={0.4}
        cooldownTicks={100}
      />
    </div>
  );
}
