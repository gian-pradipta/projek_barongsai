BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "kejuaraan" (
	"id"	INTEGER NOT NULL,
	"nama"	TEXT NOT NULL,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "juri" (
	"id"	INTEGER NOT NULL,
	"nama"	TEXT NOT NULL,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "penilaian" (
	"id"	INTEGER NOT NULL,
	"kejuaraan_id"	INTEGER NOT NULL,
	"nilai_id"	INTEGER NOT NULL,
	"juri_id"	INTEGER NOT NULL,
	"nama_tim"	TEXT NOT NULL,
	"sopan_santun"	REAL NOT NULL,
	"judul_alur"	REAL NOT NULL,
	"bentuk"	REAL NOT NULL,
	"ekspresi"	REAL NOT NULL,
	"musik"	REAL NOT NULL,
	"tradisional"	REAL NOT NULL,
	"komposisi"	REAL NOT NULL,
	"hasil_permainan"	REAL NOT NULL,
	"keterampilan"	REAL NOT NULL,
	"seragam"	REAL NOT NULL,
	"time"	REAL NOT NULL,
	FOREIGN KEY("nilai_id") REFERENCES "nilai"("id") ON UPDATE CASCADE ON DELETE CASCADE,
	FOREIGN KEY("juri_id") REFERENCES "juri"("id") ON UPDATE CASCADE ON DELETE CASCADE,
	FOREIGN KEY("kejuaraan_id") REFERENCES "kejuaraan"("id") ON UPDATE CASCADE ON DELETE CASCADE,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS "tim" (
	"id"	INTEGER NOT NULL,
	"nama"	TEXT NOT NULL,
	"kejuaraan_id"	INTEGER NOT NULL,
	FOREIGN KEY("kejuaraan_id") REFERENCES "kejuaraan"("id") ON UPDATE CASCADE ON DELETE CASCADE,
	PRIMARY KEY("id")
);
INSERT INTO "kejuaraan" VALUES (1,'AAA');
INSERT INTO "kejuaraan" VALUES (4,'aaa');
INSERT INTO "kejuaraan" VALUES (5,'aaa');
INSERT INTO "kejuaraan" VALUES (6,'aaa');
INSERT INTO "kejuaraan" VALUES (7,'Turnamen 2');
INSERT INTO "kejuaraan" VALUES (8,'Turnamen 123');
INSERT INTO "kejuaraan" VALUES (9,'Turnamen Bagus');
INSERT INTO "kejuaraan" VALUES (10,'turnamen bagus sekali');
INSERT INTO "juri" VALUES (1,'Juri 1');
INSERT INTO "juri" VALUES (2,'Juri 2');
INSERT INTO "juri" VALUES (3,'Juri 3');
INSERT INTO "juri" VALUES (4,'Juri 4');
INSERT INTO "juri" VALUES (5,'Juri 5');
INSERT INTO "tim" VALUES (1,'tim1',5);
INSERT INTO "tim" VALUES (2,'tim2',5);
INSERT INTO "tim" VALUES (3,'tim1',6);
INSERT INTO "tim" VALUES (4,'tim2',6);
INSERT INTO "tim" VALUES (5,'tim1',7);
INSERT INTO "tim" VALUES (6,'tim2',7);
INSERT INTO "tim" VALUES (7,'s',8);
INSERT INTO "tim" VALUES (8,'sss',8);
INSERT INTO "tim" VALUES (9,'ss',8);
INSERT INTO "tim" VALUES (10,'a',9);
INSERT INTO "tim" VALUES (11,'b',9);
INSERT INTO "tim" VALUES (12,'c',9);
INSERT INTO "tim" VALUES (13,'1',10);
INSERT INTO "tim" VALUES (14,'2',10);
INSERT INTO "tim" VALUES (15,'3',10);
COMMIT;
