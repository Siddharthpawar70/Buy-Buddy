# create_cricket_xml.py
import xml.etree.ElementTree as ET
from xml.dom import minidom

# Create root element
root = ET.Element("CricketTeam")

# Add Australia team
team_aus = ET.SubElement(root, "Team", country="Australia")

player = ET.SubElement(team_aus, "player")
player.text = "Steve Smith"

runs = ET.SubElement(team_aus, "runs")
runs.text = "7540"

wicket = ET.SubElement(team_aus, "wicket")
wicket.text = "17"

# Pretty print and save
xml_str = minidom.parseString(ET.tostring(root)).toprettyxml(indent="   ")

with open("cricket.xml", "w") as f:
    f.write(xml_str)

print("cricket.xml created successfully!")
print(xml_str)