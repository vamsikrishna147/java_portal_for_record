/**
 * Advanced Java Programming Lab — Record Index
 * --------------------------------------------
 * To add a new week document:
 * 1. Put the PDF (or file) inside documents/week-N/
 * 2. Add / update an entry below with the correct file path
 */
const LAB_RECORDS = [
  {
    id: "week-1",
    label: "Week 1",
    title: "Week 1 — Core vs Advanced Java Fundamentals",
    intro:
      "This week establishes the foundation of Advanced Java through comparative theory questions. The record covers how Core Java differs from Advanced Java, the features of Applets and Servlets, the roles of JDBC and ODBC in database connectivity, Cookies versus Sessions, Spring Boot versus the traditional Spring Framework, standalone versus web applications, and the basic requirements for running a web application. A short language comparison table (Java with C, C++, Python, and JavaScript) is also included for revision.",
    highlights: [
      "Core Java vs Advanced Java — packages, application type, and server need",
      "Applets — client-side lifecycle, sandbox security, and deprecation",
      "Servlets — server-side HTTP handling and key EE features",
      "Applets vs Servlets — client JVM versus server JVM",
      "JDBC and ODBC — database connectivity roles and differences",
      "Cookies vs Sessions — storage, security, and typical use",
      "Spring Boot vs traditional Spring — setup, servers, and defaults",
      "Standalone vs web apps, and requirements to execute a web application",
    ],
    folder: "documents/week-1/",
    documents: [
      {
        name: "Week 1 Advanced Java Lab",
        file: "documents/week-1/Week 1 Advanced Java Lab.pdf",
        type: "pdf",
        size: "196 KB",
      },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    title: "Week 2 — Installing and Configuring JDK on Ubuntu",
    documents: [],
    lab: {
      aim: "To download, install, and configure OpenJDK and Oracle JDK SE 26 in the Ubuntu operating system, verify the installation, and set the appropriate Java environment variables.",
      requirements: [
        "Ubuntu 22.04 / 24.04",
        "Internet connection",
        "Terminal access",
      ],
      theory:
        "Java Development Kit (JDK) is a software package required to develop, compile, and run Java applications. Ubuntu supports both the open-source OpenJDK and the official Oracle JDK. OpenJDK is commonly installed from the Ubuntu package repository, while Oracle JDK can be downloaded as a compressed archive, extracted under /opt, and configured using JAVA_HOME and PATH environment variables.",
      procedure: [
        {
          part: "Part A: Installing OpenJDK",
          steps: [
            {
              text: "Update the package list.",
              code: "sudo apt update",
            },
            {
              text: "Install OpenJDK.",
              code: "sudo apt install openjdk-21-jdk -y",
            },
            {
              text: "Verify the installation.",
              code: "java -version\njavac -version",
            },
          ],
        },
        {
          part: "Part B: Installing Oracle JDK SE 26",
          steps: [
            {
              text: "Download the Oracle JDK SE 26 Linux x64 archive from Oracle's official website.",
            },
            {
              text: "Extract and move it to the /opt directory.",
              code: "tar -xzf jdk-26_linux-x64_bin.tar.gz\nsudo mv jdk-26 /opt/",
            },
            {
              text: "Set the Java environment variables by adding the following to /etc/profile.",
              code: "export JAVA_HOME=/opt/jdk-26\nexport PATH=$JAVA_HOME/bin:$PATH",
            },
            {
              text: "Reload the profile.",
              code: "source /etc/profile",
            },
            {
              text: "Verify the installation.",
              code: "java -version\njavac -version",
            },
          ],
        },
      ],
      outputs: [
        {
          name: "week2_ss1",
          caption: "Output screenshot — OpenJDK installation and version verification",
          file: "documents/week-2/week2_ss1.png",
        },
        {
          name: "week2_ss2",
          caption: "Output screenshot — Oracle JDK SE 26 configuration and version verification",
          file: "documents/week-2/week2_ss2.png",
        },
      ],
    },
  },
  {
    id: "unit-1",
    label: "Unit 1",
    title: "Unit 1 — JDBC Connectivity and Database Operations",
    documents: [],
    subsections: [
      {
        id: "ms-access-dsn",
        label: "1. Java MS Access with DSN",
        title: "Java MS Access with DSN",
        aim: "To establish a connection between a Java application and a Microsoft Access database using DSN (Data Source Name).",
        theory:
          "A DSN (Data Source Name) is an ODBC configuration that stores the information required to connect to a database. Java uses the JDBC-ODBC bridge or UCanAccess driver (modern approach) to communicate with the MS Access database.",
        program: `import java.sql.*;

public class AccessDSN {
    public static void main(String args[]) throws Exception {
        Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
        Connection con = DriverManager.getConnection("jdbc:odbc:StudentDSN");
        System.out.println("Connection Established");
        con.close();
    }
}`,
        outputText: "Connection Established",
        result:
          "The connection between Java and the MS Access database using DSN was established successfully.",
        outputs: [
          {
            name: "unit1_ss1",
            caption: "Output screenshot — Java MS Access DSN connection",
            file: "documents/unit-1/unit1_ss1.png",
          },
        ],
      },
      {
        id: "java-mysql",
        label: "2. Java MySQL Connectivity",
        title: "Java MySQL Connectivity",
        aim: "To connect a Java application with a MySQL database using JDBC.",
        theory:
          "JDBC (Java Database Connectivity) is an API that allows Java programs to interact with databases. MySQL Connector/J provides the required JDBC driver.",
        program: `import java.sql.*;

public class MySQLConnect {
    public static void main(String args[]) throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        Connection con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/student",
            "root",
            "password"
        );
        System.out.println("Connected Successfully");
        con.close();
    }
}`,
        outputText: "Connected Successfully",
        result:
          "The Java application connected successfully to the MySQL database.",
        outputs: [
          {
            name: "unit1_ss2",
            caption: "Output screenshot — Java MySQL JDBC connection",
            file: "documents/unit-1/unit1_ss2.png",
          },
        ],
      },
      {
        id: "crud-operations",
        label: "3. CRUD Operations",
        title: "CRUD Operations",
        aim: "To perform Create, Read, Update, and Delete (CRUD) operations using JDBC.",
        theory:
          "CRUD operations are the fundamental database operations:\n\nCreate – Insert records\nRead – Retrieve records\nUpdate – Modify records\nDelete – Remove records",
        program: `Statement st = con.createStatement();
st.executeUpdate("INSERT INTO student VALUES(101,'Vamsi')");
st.executeUpdate("UPDATE student SET name='Krishna' WHERE id=101");
st.executeUpdate("DELETE FROM student WHERE id=101");
System.out.println("CRUD Operations Completed");`,
        outputText: "CRUD Operations Completed",
        result: "CRUD operations were successfully executed on the database.",
        outputs: [
          {
            name: "unit1_ss3",
            caption: "Output screenshot — JDBC CRUD operations",
            file: "documents/unit-1/unit1_ss3.png",
          },
        ],
      },
      {
        id: "statement",
        label: "4. Statement Interface",
        title: "Statement Interface",
        aim: "To execute SQL queries using the Statement interface.",
        theory:
          "The Statement interface is used to execute static SQL statements. It provides methods such as executeQuery() and executeUpdate().",
        program: `Statement st = con.createStatement();
ResultSet rs = st.executeQuery("SELECT * FROM student");

while(rs.next()) {
    System.out.println(rs.getInt(1)+" "+rs.getString(2));
}`,
        outputText: "101 Vamsi\n102 Rahul\n103 Priya",
        result:
          "SQL queries were executed successfully using the Statement interface.",
        outputs: [
          {
            name: "unit1_ss4",
            caption: "Output screenshot — Statement interface query execution",
            file: "documents/unit-1/unit1_ss4.png",
          },
        ],
      },
      {
        id: "resultset",
        label: "5. ResultSet Interface",
        title: "ResultSet Interface",
        aim: "To retrieve and display records using the ResultSet interface.",
        theory:
          "ResultSet stores the data returned by a SQL query. It provides methods such as next(), getInt(), and getString() to access table records.",
        program: `Statement st = con.createStatement();
ResultSet rs = st.executeQuery("SELECT * FROM student");

while(rs.next()) {
    System.out.println(
        rs.getInt("id") + " " +
        rs.getString("name")
    );
}`,
        outputText: "101 Vamsi\n102 Rahul\n103 Priya",
        result:
          "The records were successfully retrieved and displayed using the ResultSet interface.",
        outputs: [
          {
            name: "unit1_ss5",
            caption: "Output screenshot — ResultSet interface record retrieval",
            file: "documents/unit-1/unit1_ss5.png",
          },
        ],
      },
    ],
  },
  {
    id: "week-4",
    label: "Week 4",
    title: "Week 4 — Lab Record",
    intro:
      "Week 4 exercises and write-up. Add your file to documents/week-4 to make it viewable and downloadable from this portal.",
    folder: "documents/week-4/",
    documents: [],
  },
  {
    id: "week-5",
    label: "Week 5",
    title: "Week 5 — Lab Record",
    intro:
      "Week 5 lab session record. Keep the PDF in documents/week-5 and list it here for frontend access.",
    folder: "documents/week-5/",
    documents: [],
  },
];
