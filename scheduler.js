// Lightweight task scheduler utilities
// Each task: { name: string, start: number, end: number, priority: 'High'|'Medium'|'Low' }

// Sort tasks by start time (stable enough for identical start values)
function sortByStart(tasks) {
  // O(n log n) time, O(log n) space typical for JS sort
  return [...tasks].sort((a, b) => a.start - b.start || a.end - b.end);
}

// Group tasks by priority using a hash map
function groupByPriority(tasks) {
  // O(n) time, O(k) space where k=priorities present
  const groups = { High: [], Medium: [], Low: [] };
  for (const t of tasks) {
    const key = groups.hasOwnProperty(t.priority) ? t.priority : 'Low';
    groups[key].push(t);
  }
  return groups;
}

// Detect overlapping tasks (interval sweep after sorting by start)
function findOverlaps(tasks) {
  // O(n log n) from sorting; sweep is O(n)
  const sorted = sortByStart(tasks);
  const overlaps = [];
  let prev = null;
  for (const t of sorted) {
    if (prev && t.start < prev.end) {
      overlaps.push([prev, t]);
    }
    if (!prev || t.end > prev.end) {
      prev = t; // keep the task with the farthest end to detect further overlaps
    }
  }
  return overlaps;
}

// Optional: estimate memory usage (rough) in bytes
function estimateMemoryUsage(taskCount) {
  // Rough heuristic: assume ~120 bytes per task object
  return taskCount * 120;
}

// Demo / quick test
if (require.main === module) {
  const tasks = [
    { name: 'Plan', start: 9, end: 10, priority: 'High' },
    { name: 'Write', start: 9.5, end: 11, priority: 'Medium' },
    { name: 'Review', start: 11, end: 12, priority: 'Low' },
    { name: 'Sync', start: 10.5, end: 11.5, priority: 'High' },
  ];

  console.log('Original tasks:');
  console.table(tasks);

  console.log('\nSorted by start:');
  console.table(sortByStart(tasks));

  console.log('\nGrouped by priority:');
  console.log(groupByPriority(tasks));

  console.log('\nOverlapping pairs:');
  for (const [a, b] of findOverlaps(tasks)) {
    console.log(`${a.name} overlaps with ${b.name}`);
  }

  console.log('\nEstimated memory (bytes):', estimateMemoryUsage(tasks.length));
}

module.exports = { sortByStart, groupByPriority, findOverlaps, estimateMemoryUsage };
