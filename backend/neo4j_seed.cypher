// neo4j_seed.cypher
// Clear existing data
MATCH (n) DETACH DELETE n;

// Create User
CREATE (u:User {name: 'Aanya', id: 'user_1'});

// Create Emotions
CREATE (anxiety:Emotion {label: 'Anxiety'});
CREATE (calm:Emotion {label: 'Calm'});
CREATE (focus:Emotion {label: 'Focus'});
CREATE (stress:Emotion {label: 'Stress'});
CREATE (joy:Emotion {label: 'Joy'});

MATCH (stress:Emotion {label: 'Stress'}), (anxiety:Emotion {label: 'Anxiety'})
CREATE (stress)-[:LEADS_TO]->(anxiety);

// Create Habits/Contexts
CREATE (deadline:Habit {name: 'Deadline', category: 'Work'});
CREATE (exercise:Habit {name: 'Exercise', category: 'Health'});
CREATE (meditation:Habit {name: 'Meditation', category: 'Health'});
CREATE (scrolling:Habit {name: 'Doomscrolling', category: 'Habit'});

// Create Data for the past 2 weeks
// Pattern: Low sleep -> Anxiety

// Day 1
MATCH (u:User {id: 'user_1'}), (calm:Emotion {label: 'Calm'})
CREATE (sl1:SleepLog {hours: 7.5, quality: 'Good', date: '2026-06-12'})
CREATE (me1:MoodEvent {emotion: 'Calm', intensity: 7, timestamp: '2026-06-12T18:00:00Z', text: 'Had a peaceful day.'})
CREATE (u)-[:EXPERIENCED]->(me1)
CREATE (me1)-[:OCCURRED_AFTER]->(sl1)
CREATE (me1)-[:TAGGED]->(calm);

// Day 2 (Pattern starts: Low Sleep)
MATCH (u:User {id: 'user_1'}), (anx:Emotion {label: 'Anxiety'}), (dead:Habit {name: 'Deadline'})
CREATE (sl2:SleepLog {hours: 4.5, quality: 'Poor', date: '2026-06-13'})
CREATE (me2:MoodEvent {emotion: 'Anxiety', intensity: 8, timestamp: '2026-06-13T20:00:00Z', text: 'Feeling overwhelmed with work.'})
CREATE (u)-[:EXPERIENCED]->(me2)
CREATE (me2)-[:OCCURRED_AFTER]->(sl2)
CREATE (me2)-[:TAGGED]->(anx)
CREATE (me2)-[:TRIGGERED_BY]->(dead);

// Day 3
MATCH (u:User {id: 'user_1'}), (foc:Emotion {label: 'Focus'}), (ex:Habit {name: 'Exercise'})
CREATE (sl3:SleepLog {hours: 8.0, quality: 'Excellent', date: '2026-06-14'})
CREATE (me3:MoodEvent {emotion: 'Focus', intensity: 9, timestamp: '2026-06-14T15:00:00Z', text: 'Got a lot done today.'})
CREATE (u)-[:EXPERIENCED]->(me3)
CREATE (me3)-[:OCCURRED_AFTER]->(sl3)
CREATE (me3)-[:TAGGED]->(foc)
CREATE (me3)-[:TRIGGERED_BY]->(ex);

// Day 4 (Low sleep)
MATCH (u:User {id: 'user_1'}), (anx:Emotion {label: 'Anxiety'})
CREATE (sl4:SleepLog {hours: 5.0, quality: 'Poor', date: '2026-06-15'})
CREATE (me4:MoodEvent {emotion: 'Anxiety', intensity: 7, timestamp: '2026-06-15T19:00:00Z', text: 'Cannot stop thinking about the presentation.'})
CREATE (u)-[:EXPERIENCED]->(me4)
CREATE (me4)-[:OCCURRED_AFTER]->(sl4)
CREATE (me4)-[:TAGGED]->(anx);

// Day 5
MATCH (u:User {id: 'user_1'}), (str:Emotion {label: 'Stress'}), (dead:Habit {name: 'Deadline'})
CREATE (sl5:SleepLog {hours: 7.0, quality: 'Fair', date: '2026-06-16'})
CREATE (me5:MoodEvent {emotion: 'Stress', intensity: 6, timestamp: '2026-06-16T14:00:00Z', text: 'Busy but manageable.'})
CREATE (u)-[:EXPERIENCED]->(me5)
CREATE (me5)-[:OCCURRED_AFTER]->(sl5)
CREATE (me5)-[:TAGGED]->(str)
CREATE (me5)-[:TRIGGERED_BY]->(dead);

// Day 6 (Low sleep)
MATCH (u:User {id: 'user_1'}), (anx:Emotion {label: 'Anxiety'}), (scroll:Habit {name: 'Doomscrolling'})
CREATE (sl6:SleepLog {hours: 4.0, quality: 'Very Poor', date: '2026-06-17'})
CREATE (me6:MoodEvent {emotion: 'Anxiety', intensity: 9, timestamp: '2026-06-17T21:00:00Z', text: 'Heart is racing, can’t sleep.'})
CREATE (u)-[:EXPERIENCED]->(me6)
CREATE (me6)-[:OCCURRED_AFTER]->(sl6)
CREATE (me6)-[:TAGGED]->(anx)
CREATE (me6)-[:TRIGGERED_BY]->(scroll);

// Day 7
MATCH (u:User {id: 'user_1'}), (j:Emotion {label: 'Joy'}), (ex:Habit {name: 'Exercise'})
CREATE (sl7:SleepLog {hours: 8.5, quality: 'Good', date: '2026-06-18'})
CREATE (me7:MoodEvent {emotion: 'Joy', intensity: 8, timestamp: '2026-06-18T12:00:00Z', text: 'Great walk in the park.'})
CREATE (u)-[:EXPERIENCED]->(me7)
CREATE (me7)-[:OCCURRED_AFTER]->(sl7)
CREATE (me7)-[:TAGGED]->(j)
CREATE (me7)-[:TRIGGERED_BY]->(ex);

// Day 8 (Low Sleep)
MATCH (u:User {id: 'user_1'}), (anx:Emotion {label: 'Anxiety'})
CREATE (sl8:SleepLog {hours: 4.5, quality: 'Poor', date: '2026-06-19'})
CREATE (me8:MoodEvent {emotion: 'Anxiety', intensity: 7, timestamp: '2026-06-19T22:00:00Z', text: 'Feeling on edge.'})
CREATE (u)-[:EXPERIENCED]->(me8)
CREATE (me8)-[:OCCURRED_AFTER]->(sl8)
CREATE (me8)-[:TAGGED]->(anx);

// Day 9 (Good sleep, no anxiety)
MATCH (u:User {id: 'user_1'}), (calm:Emotion {label: 'Calm'}), (med:Habit {name: 'Meditation'})
CREATE (sl9:SleepLog {hours: 7.5, quality: 'Good', date: '2026-06-20'})
CREATE (me9:MoodEvent {emotion: 'Calm', intensity: 8, timestamp: '2026-06-20T17:00:00Z', text: 'Relaxing weekend.'})
CREATE (u)-[:EXPERIENCED]->(me9)
CREATE (me9)-[:OCCURRED_AFTER]->(sl9)
CREATE (me9)-[:TAGGED]->(calm)
CREATE (me9)-[:TRIGGERED_BY]->(med);

// Day 10 (Low sleep, breaks the pattern by not having anxiety - optional but good for "4 of 5 cycles")
MATCH (u:User {id: 'user_1'}), (str:Emotion {label: 'Stress'})
CREATE (sl10:SleepLog {hours: 5.0, quality: 'Fair', date: '2026-06-21'})
CREATE (me10:MoodEvent {emotion: 'Stress', intensity: 5, timestamp: '2026-06-21T18:00:00Z', text: 'Tired but okay.'})
CREATE (u)-[:EXPERIENCED]->(me10)
CREATE (me10)-[:OCCURRED_AFTER]->(sl10)
CREATE (me10)-[:TAGGED]->(str);

// Day 11
MATCH (u:User {id: 'user_1'}), (calm:Emotion {label: 'Calm'})
CREATE (sl11:SleepLog {hours: 6.5, quality: 'Fair', date: '2026-06-22'})
CREATE (me11:MoodEvent {emotion: 'Calm', intensity: 6, timestamp: '2026-06-22T20:00:00Z', text: 'Quiet evening.'})
CREATE (u)-[:EXPERIENCED]->(me11)
CREATE (me11)-[:OCCURRED_AFTER]->(sl11)
CREATE (me11)-[:TAGGED]->(calm);

// Day 12 (Conflict 1)
MATCH (u:User {id: 'user_1'}), (foc:Emotion {label: 'Focus'}), (dead:Habit {name: 'Deadline'}), (str:Emotion {label: 'Stress'})
CREATE (sl12:SleepLog {hours: 8.0, quality: 'Good', date: '2026-06-23'})
CREATE (me12:MoodEvent {emotion: 'Focus', intensity: 8, timestamp: '2026-06-23T10:00:00Z', text: 'I feel fine.', source: 'voice'})
CREATE (me12f:MoodEvent {emotion: 'Stress', intensity: 7, timestamp: '2026-06-23T10:00:05Z', text: 'Facial Scan Detected: Stress', source: 'face'})
CREATE (u)-[:EXPERIENCED]->(me12)
CREATE (u)-[:EXPERIENCED]->(me12f)
CREATE (me12)-[:OCCURRED_AFTER]->(sl12)
CREATE (me12)-[:TAGGED]->(foc)
CREATE (me12f)-[:TAGGED]->(str)
CREATE (me12)-[:TRIGGERED_BY]->(dead)
CREATE (me12)-[:CONFLICTS_WITH]->(me12f);

// Day 13 (Low sleep)
MATCH (u:User {id: 'user_1'}), (anx:Emotion {label: 'Anxiety'}), (scroll:Habit {name: 'Doomscrolling'})
CREATE (sl13:SleepLog {hours: 3.5, quality: 'Very Poor', date: '2026-06-24'})
CREATE (me13:MoodEvent {emotion: 'Anxiety', intensity: 9, timestamp: '2026-06-24T15:00:00Z', text: 'Everything is too much right now.', source: 'voice'})
CREATE (u)-[:EXPERIENCED]->(me13)
CREATE (me13)-[:OCCURRED_AFTER]->(sl13)
CREATE (me13)-[:TAGGED]->(anx)
CREATE (me13)-[:TRIGGERED_BY]->(scroll);

// Day 14 (Current Day - Conflict 2)
MATCH (u:User {id: 'user_1'}), (calm:Emotion {label: 'Calm'}), (anx:Emotion {label: 'Anxiety'})
CREATE (sl14:SleepLog {hours: 7.0, quality: 'Fair', date: '2026-06-25'})
CREATE (me14:MoodEvent {emotion: 'Calm', intensity: 5, timestamp: '2026-06-25T09:00:00Z', text: 'Starting to feel better.', source: 'voice'})
CREATE (me14f:MoodEvent {emotion: 'Anxiety', intensity: 8, timestamp: '2026-06-25T09:00:02Z', text: 'Facial Scan Detected: Anxiety', source: 'face'})
CREATE (u)-[:EXPERIENCED]->(me14)
CREATE (u)-[:EXPERIENCED]->(me14f)
CREATE (me14)-[:OCCURRED_AFTER]->(sl14)
CREATE (me14)-[:TAGGED]->(calm)
CREATE (me14f)-[:TAGGED]->(anx)
CREATE (me14)-[:CONFLICTS_WITH]->(me14f);
