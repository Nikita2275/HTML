<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html"/>
    <xsl:template match="/">
        <table border="1">
            <tr>
                <th><strong>Номер зачётки</strong></th>
                <th><strong>ФИО</strong></th>
                <th><strong>Курс</strong></th>
                <th><strong>Группа</strong></th>
            </tr>
            <xsl:for-each select="students/student">
                <tr>
                    <td><xsl:value-of select="IDNumber"/></td>
                    <td><xsl:value-of select="fullName"/></td>
                    <td><xsl:value-of select="course"/></td>
                    <td><xsl:value-of select="group"/></td>
                </tr>
            </xsl:for-each>
        </table>
    </xsl:template>
</xsl:stylesheet>