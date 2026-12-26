-- TerraLab | A rectangular filter and an exact circle, in metres
-- Run from the project root with sqlite3 -header -column :memory: < examples/spatial-search.sql
-- Everything is part of a single read-only statement. No tables or extensions are required.
-- Before running, predict when a zero-radius search returns a station.
WITH RECURSIVE
  ids(id) AS (
    VALUES (0)
    UNION ALL SELECT id + 1 FROM ids WHERE id < 125
  ),
  -- The point layer in the lab uses this same deterministic teaching dataset.
  -- The origin is the upper left. x increases east and y increases south.
  stations(id, x, y) AS (
    SELECT id,
      (127 * id + 53 * id * id + 21) % 601,
      (197 * id + 19 * id * id + 31) % 361
    FROM ids
  ),
  -- Add a sixth window here. Use a new name and a nonnegative radius.
  windows(seq, name, cx, cy, r) AS (
    VALUES
      (1, 'Default',  300, 180, 105),
      (2, 'Corner',    16,  26,   5),
      (3, 'Boundary',  21,  26,   5),
      (4, 'Empty',      0,   0,   0),
      (5, 'On site',   21,  31,   0)
  ),
  -- Baseline: compare squared distances directly for all stations.
  brute AS (
    SELECT w.seq, s.id FROM windows w CROSS JOIN stations s
    WHERE (s.x-w.cx)*(s.x-w.cx) + (s.y-w.cy)*(s.y-w.cy) <= w.r*w.r
  ),
  -- First keep points inside the box, including the edges.
  candidates AS (
    SELECT w.seq, s.id, s.x-w.cx AS dx, s.y-w.cy AS dy, w.r
    FROM windows w JOIN stations s
      ON s.x BETWEEN w.cx-w.r AND w.cx+w.r
     AND s.y BETWEEN w.cy-w.r AND w.cy+w.r
  ),
  -- Test the circle on that smaller set. Try replacing <= with <.
  exact AS (
    SELECT seq, id FROM candidates WHERE dx*dx + dy*dy <= r*r
  ),
  -- Equal counts alone cannot establish that the IDs are the same.
  missed AS (SELECT * FROM brute EXCEPT SELECT * FROM exact),
  extra AS (SELECT * FROM exact EXCEPT SELECT * FROM brute)
SELECT w.name,
  (SELECT COUNT(*) FROM candidates c WHERE c.seq=w.seq) AS boxes,
  (SELECT COUNT(*) FROM brute b WHERE b.seq=w.seq) AS baseline,
  (SELECT COUNT(*) FROM exact e WHERE e.seq=w.seq) AS matches,
  (SELECT COUNT(*) FROM missed m WHERE m.seq=w.seq) AS missed,
  (SELECT COUNT(*) FROM extra x WHERE x.seq=w.seq) AS extra
FROM windows w
ORDER BY w.seq;

-- To see station IDs, replace the final SELECT with:
-- SELECT seq, id FROM exact ORDER BY seq, id;
-- An actual index is a separate design decision. The query demonstrates set
-- equivalence. The SQLite planner controls how it is executed.
